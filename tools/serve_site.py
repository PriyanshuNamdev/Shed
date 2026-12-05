#!/usr/bin/env python3
"""Serve the Shed website (docs/) locally with caching turned off.

python3 -m http.server sends no cache headers, so browsers (Firefox especially)
can keep using an old site.css or site.js after the files change, which breaks
the page. This server tells the browser to fetch every file fresh.

Usage: python3 tools/serve_site.py [port]   (default 8766)
"""

import functools
import http.server
import pathlib
import sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8766
DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


handler = functools.partial(NoCacheHandler, directory=str(DOCS))
with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler) as server:
    print(f"Shed website: http://localhost:{PORT}")
    server.serve_forever()
