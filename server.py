#!/usr/bin/env python3
"""Serve BMI Delight with a bounded application health endpoint."""

from __future__ import annotations

import os
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

SITE_ROOT = Path(__file__).parent / "site"
HOST = os.environ.get("BMI_DELIGHT_HOST", "0.0.0.0")
PORT = int(os.environ.get("BMI_DELIGHT_PORT", "8080"))


class SiteHandler(SimpleHTTPRequestHandler):
    server_version = "BMIDelight/1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(SITE_ROOT), **kwargs)

    def end_headers(self) -> None:
        # The buildless app uses stable asset names. Never let browsers or the
        # CDN retain JavaScript that can disagree with newly deployed content.
        if urlsplit(self.path).path != "/healthz":
            self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()")
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        super().end_headers()

    def do_GET(self) -> None:  # noqa: N802 - stdlib handler API
        path = urlsplit(self.path).path
        if path == "/healthz":
            payload = b'{"status":"ok"}\n'
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if path == "/":
            self.path = "/index.html"
        super().do_GET()

    def list_directory(self, path):  # noqa: ANN001 - stdlib handler API
        self.send_error(HTTPStatus.NOT_FOUND)
        return None

    def log_message(self, fmt: str, *args) -> None:
        # Paths are static and form values are never placed in URLs.
        super().log_message(fmt, *args)


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), SiteHandler)
    print(f"Serving BMI delight site on {HOST}:{PORT}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
