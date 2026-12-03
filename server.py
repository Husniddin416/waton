#!/usr/bin/env python3
"""
InfoLogik — Static File Server (Render.com uchun)
"""

import os
import http.server
import socketserver

PORT = int(os.environ.get('PORT', 10000))
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DIST_DIR = os.path.join(BASE_DIR, 'dist')
SERVE_DIR = DIST_DIR if os.path.isdir(DIST_DIR) else BASE_DIR


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.js': 'application/javascript',
        '.mjs': 'application/javascript',
        '.css': 'text/css',
        '.html': 'text/html; charset=utf-8',
        '.json': 'application/json',
        '.svg': 'image/svg+xml',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SERVE_DIR, **kwargs)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        super().end_headers()

    def log_message(self, format, *args):
        print(f"[{self.address_string()}] {format % args}")


with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
    print(f"InfoLogik server ishga tushdi ({SERVE_DIR}): http://0.0.0.0:{PORT}")
    httpd.serve_forever()
