"""Local preview that behaves like Cloudflare Pages: /prices serves prices.html.
Run:  python website/_build/serve.py   then open http://localhost:8765/"""
import http.server, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def send_head(self):
        path = self.path.split('?', 1)[0].split('#', 1)[0]
        if path != '/' and '.' not in path.rsplit('/', 1)[-1]:
            if (ROOT / (path.lstrip('/') + '.html')).is_file():
                self.path = path + '.html' + self.path[len(path):]
        f = super().send_head()
        return f

    def send_error(self, code, message=None, explain=None):
        if code == 404 and (ROOT / '404.html').is_file():
            body = (ROOT / '404.html').read_bytes()
            self.send_response(404)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code, message, explain)


http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
