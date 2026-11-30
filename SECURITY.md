# Security policy

## Supported versions

Security fixes are applied to the latest release.

## Reporting a vulnerability

Please use GitHub's private vulnerability reporting feature for this repository.
Do not open a public issue containing exploit details or sensitive information.

## Trust boundary

BMI Delight is stateless. Height, weight, unit choice, and optional sex values
remain in browser memory and are not submitted to the server. The server exposes
only static files and a data-free `/healthz` response. It has no database,
authentication, cookies, analytics, third-party JavaScript, or writable runtime
state.

Deployments should use HTTPS, retain the shipped security headers, run the
container without additional Linux capabilities, and pin released images by
digest.
