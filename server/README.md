# Payment server for the spell, the golden fish and the refills

Usion keeps a payment on hold until a server confirms it. With no confirmation the credits go back to the player after 72 hours. This small file does the confirming. The horse does not need it.

1. Upload the game to Usion first. You need its **service id**.
2. Make a free Cloudflare account, create a **Worker**, and paste in `worker.js`.
3. In the Worker settings add a plain variable: `SERVICE_ID` = the service id of the game. No password or token is needed. Never put your Usion token here.
4. Copy the Worker address into `world1/js/shop.js`: `const PAY={url:'https://your-worker.workers.dev'};` (no slash at the end).
5. Upload the game again and buy one spell yourself as a real test.

Items paid this way: `spell` 300, `gold` 200, `meal` (food refill) 100, `tea` (energy refill) 100, `pack` (3 meals, 3 teas, 1 spell) 600, `save` (one rescue when about to faint) 100, `knot` (Life Thread, +1 life) 150, `starter` (2 spells, 1 thread, 2 meals, 1 tea; offered once) 300, `nine` (5 threads, 2 spells) 900, `hero` (5 spells, 5 threads, 3 meals, 3 teas, 2 golden fish) 2000.

Prices are in two places and must be the same: `ITEM` in `world1/js/shop.js` and `PRICE` in `worker.js`.

## Things bought once and kept forever

These do not need the server. The account that owns the game adds them to the Usion catalog. The product id must match exactly. The game shows the price you set there; until an item is in the catalog its credit button says "Удахгүй" (soon).

| Product id | Name in the game | What it does | Fish price | Suggested credits |
|---|---|---|---|---|
| `horse` | Адуу | Twice as fast, gallop from the map | - | your choice |
| `needle` | Зүү сэлэм | Hits 15% harder | 1500 | 800 |
| `fang` | Соёо сэлэм | Hits 35% harder | 5000 | 2200 |
| `knit` | Сүлжмэл хантааз | 15% less damage | 1500 | 800 |
| `button` | Товчин хуяг | 35% less damage | 5000 | 2200 |
| `balloon` | Бууз бөмбөлөг | Cute only | - | 500 |
| `bloom` | Цэцэгтэй мөр | Cute only | 150 | 500 |
| `beetle` | Гэрэлт цох | A light at night | - | 800 |
| `pal` | Хулгана найз | Cute only, runs behind you | - | 1000 |

The credit prices are my guesses. Check them against what other games on Usion charge. Fish prices are in `GEAR` and `CUTE` in `world1/js/gran.js`.
