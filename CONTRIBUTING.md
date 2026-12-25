# Contributing

Thank you for helping improve the public protocol and its documentation.

## Ways to contribute

- Fix unclear documentation or translations.
- Report damaged or missing QR parts.
- Improve setup instructions for a model platform.
- Add reproducible examples and integrity checks.
- Suggest protocol behavior changes through an issue; do not submit a silent protocol change.

## Before opening an issue

Search existing issues and include:

- The exact file or platform affected.
- Steps to reproduce the problem.
- The expected and actual result.
- Your model or platform, if relevant.
- Screenshots or logs when they clarify the report.

Do not include private information, credentials, or unpublished confidential material.

## Pull requests

1. Start from the current `main` branch and use a descriptive branch name.
2. Keep one logical change per pull request.
3. Update affected English and Persian documentation.
4. Run `python3 tools/validate_protocol.py`.
5. Run `python3 -m unittest discover -s tests -v`.
6. Describe verification performed and any platform-specific limitations.

Protocol integrity changes require a clear design rationale, version discussion, and a
reviewed update to `protocol.json`, the QR assets, and `README.md`.

## Code of conduct

Participation is governed by [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
