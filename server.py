"""Local web server for Opening Coach.

Serves the app and offers a small fallback proxy to the public chess.com API at
/api/chesscom/... (used only if the browser cannot reach api.chess.com directly).

Run:  py server.py   (then open http://localhost:8765)
"""
import http.server
import socketserver
import sys
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path

PORT = next((int(a) for a in sys.argv[1:] if a.isdigit()), 8765)
ROOT = Path(__file__).resolve().parent
UA = "OpeningCoach/1.0 (local opening trainer)"


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(ROOT), **kw)

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".wasm": "application/wasm",
        ".svg": "image/svg+xml",
    }

    def do_GET(self):
        if self.path.startswith("/api/chesscom/"):
            return self.proxy()
        return super().do_GET()

    def proxy(self):
        sub = self.path[len("/api/chesscom/"):]
        if not sub.startswith("pub/") or ".." in sub:
            self.send_error(400)
            return
        url = "https://api.chess.com/" + sub
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                body, status = r.read(), r.status
        except urllib.error.HTTPError as e:
            body, status = e.read(), e.code
        except Exception as e:  # network error
            self.send_error(502, str(e))
            return
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, fmt, *args):
        pass  # keep the console quiet


class Server(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    with Server(("127.0.0.1", PORT), Handler) as httpd:
        url = f"http://localhost:{PORT}/"
        print(f"Opening Coach running at {url}  (Ctrl+C to stop)")
        if "--no-browser" not in sys.argv:
            webbrowser.open(url)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
