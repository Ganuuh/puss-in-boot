"""Local preview server: python3 dev/3d/serve.py, then open http://127.0.0.1:8124/dev/3d/compare.html

`python3 -m http.server` queues only 5 connections, so it can drop some of the game's scripts and leave a blank page.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class Server(ThreadingHTTPServer):
    request_queue_size = 128


root = Path(__file__).resolve().parents[2]
Server(("127.0.0.1", 8124), partial(SimpleHTTPRequestHandler, directory=str(root))).serve_forever()
