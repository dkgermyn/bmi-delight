# BMI Delight

BMI Delight looks like a conventional BMI calculator, but it never calculates
or classifies BMI. After a visitor enters height, weight, and an optional sex
response, it returns a positive affirmation and playful, sourced comparisons to
animal sizes.

The application is deliberately small and self-contained: buildless HTML, CSS,
and JavaScript served by a Python standard-library HTTP server. It has no
database, cookies, analytics, third-party scripts, or writable application
state.

## Features

- Imperial and metric inputs with accessible validation.
- Positive affirmations instead of BMI values or health classifications.
- Nineteen illustrated animal species with linked wildlife sources.
- Explicitly worded stacked-height and body-length comparisons.
- Optional sourced female and male references for capybaras, quokkas, and sea
  otters; other responses use the general species reference.
- Browser-only form processing: entered values are not submitted, persisted,
  placed in URLs, or sent to analytics.
- Responsive layout, reduced-motion support, strict security headers, and a
  data-free `/healthz` endpoint.

Animal values are representative adult measurements, not claims that every
member of a species is the same size. The app is playful and does not provide
medical advice.

## Quick start

With Docker Compose:

```sh
docker compose up --build
```

Open `http://localhost:8080`. The Compose service binds only to localhost by
default.

Without Docker:

```sh
python3 server.py
```

The listening address and port can be changed with `BMI_DELIGHT_HOST` and
`BMI_DELIGHT_PORT`.

## Testing

```sh
npm test
PYTHONPATH=. python3 -m unittest discover -s tests -p 'test_*.py'
python3 -m compileall -q server.py tests
docker compose config --quiet
docker build -t bmi-delight:test .
```

## Container releases

Tags matching `v*` publish versioned images to this repository's GitHub
Container Registry namespace. Production operators should pin both a semantic
version and its immutable digest.

## Privacy and security

Form values never leave the browser. The server receives only requests for
static files and `/healthz`; it cannot access the form fields. See
[`SECURITY.md`](SECURITY.md) for reporting guidance and the documented trust
boundary.

## Contributing

Bug reports, source corrections, accessibility improvements, and new sourced
animal comparisons are welcome. Please read [`CONTRIBUTING.md`](CONTRIBUTING.md)
before opening a pull request.

BMI Delight is released under the [MIT License](LICENSE).
