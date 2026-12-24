// Small payment server for "Хулгайч муураас Гуталт муур" (Cloudflare Worker, module syntax).
// It confirms credit payments for items that get used up: the Life Spell, the Golden Fish, the hot meal, the milk tea, one rescue, the Life Thread and the packs.
// It needs no password or token. Set one plain variable: SERVICE_ID = the Usion service id of the game.
const PRICE = { spell: 300, gold: 200, meal: 100, tea: 100, pack: 600, save: 100, knot: 150, starter: 300, nine: 900, hero: 2000 }; // must match ITEM in world1/js/shop.js
const API = 'https://mobile.mongolai.mn/wallet/receipt/';
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' };
const reply = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

async function call(path, body) {
  try {
    const r = await fetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return { status: r.status, data: await r.json().catch(() => ({})) };
  } catch (e) { return { status: 0, data: {} }; }
}

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
    if (req.method !== 'POST' || new URL(req.url).pathname !== '/buy') return reply({ ok: false }, 404);
    if (!env.SERVICE_ID) return reply({ ok: false, error: 'SERVICE_ID is not set' }, 500);
    const { item, receiptToken } = await req.json().catch(() => ({})) || {};
    if (!Object.hasOwn(PRICE, item) || typeof receiptToken !== 'string' || !receiptToken || receiptToken.length > 4000) return reply({ ok: false }, 400);

    // 1. Is this payment for our game, and for the right amount?
    const v = await call('verify-pending', { receipt_token: receiptToken, expected_service_id: env.SERVICE_ID, expected_amount: PRICE[item] });
    const good = v.status === 200 && v.data.valid === true;
    // 409 = settled or refunded before (a retry). Settling again is safe and tells us which.
    if (good || v.status === 409) {
      const s = await call('settle', { receipt_token: receiptToken });
      if (s.data.outcome === 'settled' || s.data.outcome === 'already_settled') return reply({ ok: true });
      if (s.data.outcome === 'already_refunded') return reply({ ok: false, refunded: true });
      return reply({ ok: false, retry: true }, 503);
    }
    // 2. Usion is down or busy: keep the payment as it is, the game asks again later.
    if (v.status === 0 || v.status === 429 || v.status >= 500) return reply({ ok: false, retry: true }, 503);
    // 3. Wrong game or wrong amount: give the credits back.
    const r = await call('refund', { receipt_token: receiptToken });
    if (r.data.outcome === 'refunded' || r.data.outcome === 'already_refunded') return reply({ ok: false, refunded: true });
    return reply({ ok: false, retry: true }, 503);
  },
};
