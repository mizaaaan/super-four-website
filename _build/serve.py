"""Local preview that behaves like Cloudflare Pages: /prices serves prices.html.
Run:  python website/_build/serve.py   then open http://localhost:8765/"""
import http.server, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765


def read_headers():
    """The rules in _headers (same format Cloudflare uses), so the preview sends the same headers."""
    rules, cur = [], None
    for line in (ROOT / '_headers').read_text(encoding='utf-8').splitlines():
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        if not line[0].isspace():
            cur = (re.compile('^' + re.escape(line.strip()).replace(r'\*', '.*') + '$'), [])
            rules.append(cur)
        elif cur:
            k, v = line.strip().split(':', 1)
            cur[1].append((k.strip(), v.strip()))
    return rules


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def end_headers(self):
        path = self.path.split('?', 1)[0]
        for pat, hdrs in read_headers():
            if pat.match(path):
                for k, v in hdrs:
                    if k.lower() != 'strict-transport-security':  # https only; this is plain http
                        self.send_header(k, v)
        super().end_headers()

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
