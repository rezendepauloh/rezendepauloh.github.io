#!/usr/bin/env python3
"""Servidor local que imita o GitHub Pages, servindo a pasta _site/ (gerada pelo ./build.sh):
/tools -> tools.html, /blog/ -> blog/index.html, /blog/<slug> -> blog/<slug>.html,
/blog -> redireciona para /blog/, e caminhos inexistentes -> 404.html (status 404).

Uso: python3 scripts/serve.py [porta]   (padrão: 8000)
"""
import http.server
import os
import sys
from urllib.parse import urlsplit

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '_site'))


class PagesHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_head(self):
        url = urlsplit(self.path)
        fs = self.translate_path(url.path)
        if os.path.isdir(fs):
            if not url.path.endswith('/'):
                self.send_response(301)
                self.send_header('Location', url.path + '/' + (('?' + url.query) if url.query else ''))
                self.end_headers()
                return None
            if os.path.isfile(os.path.join(fs, 'index.html')):
                return super().send_head()
        elif os.path.isfile(fs):
            return super().send_head()
        elif os.path.isfile(fs + '.html'):
            self.path = url.path + '.html'
            return super().send_head()
        # Fallback igual ao GitHub Pages
        try:
            f = open(os.path.join(ROOT, '404.html'), 'rb')
        except OSError:
            self.send_error(404)
            return None
        self.send_response(404)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(os.fstat(f.fileno()).st_size))
        self.end_headers()
        return f


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    print(f'Servindo {ROOT} em http://localhost:{port}  (Ctrl+C para parar)')
    http.server.ThreadingHTTPServer(('127.0.0.1', port), PagesHandler).serve_forever()
