import http.client
import threading
import unittest

import server


class ServerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.httpd = server.ThreadingHTTPServer(("127.0.0.1", 0), server.SiteHandler)
        cls.thread = threading.Thread(target=cls.httpd.serve_forever, daemon=True)
        cls.thread.start()
        cls.port = cls.httpd.server_address[1]

    @classmethod
    def tearDownClass(cls):
        cls.httpd.shutdown()
        cls.httpd.server_close()
        cls.thread.join(timeout=2)

    def request(self, path):
        connection = http.client.HTTPConnection("127.0.0.1", self.port, timeout=2)
        connection.request("GET", path)
        response = connection.getresponse()
        body = response.read()
        connection.close()
        return response, body

    def test_healthz_is_bounded_json(self):
        response, body = self.request("/healthz")
        self.assertEqual(response.status, 200)
        self.assertEqual(body, b'{"status":"ok"}\n')
        self.assertEqual(response.getheader("Cache-Control"), "no-store")

    def test_home_looks_like_bmi_calculator_and_has_security_headers(self):
        response, body = self.request("/")
        self.assertEqual(response.status, 200)
        self.assertIn(b"BMI Calculator", body)
        self.assertIn(b"Calculate my BMI", body)
        self.assertIn(b"processed only in your browser", body)
        self.assertIn(b"not sent to the server, collected, or stored", body)
        self.assertIn(b"Measurement source", body)
        self.assertNotIn(b"whimsical", body)
        self.assertNotIn(b"No actual BMI", body)
        self.assertEqual(response.getheader("Cache-Control"), "no-store, max-age=0")
        self.assertIn("default-src 'self'", response.getheader("Content-Security-Policy"))
        self.assertEqual(response.getheader("X-Frame-Options"), "DENY")

    def test_javascript_is_never_served_stale(self):
        response, body = self.request("/core.js")
        self.assertEqual(response.status, 200)
        self.assertIn(b"tails not included", body)
        self.assertEqual(response.getheader("Cache-Control"), "no-store, max-age=0")

    def test_directory_listing_is_disabled(self):
        response, _ = self.request("/assets/")
        self.assertEqual(response.status, 404)


if __name__ == "__main__":
    unittest.main()
