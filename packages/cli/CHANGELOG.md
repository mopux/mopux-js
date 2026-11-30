# Changelog

All notable changes to `@mopux/cli` are documented here. The project follows [Semantic Versioning](https://semver.org/).

## 0.2.0 - 2026-11-30

Targets Mopux API 1.5.0 with `@mopux/sdk` 0.3.0.

- Task statuses show the computed delay, e.g. `Pending (delayed)`, in `tasks my`, `board` and `task show`.
- The task status `-1` is no longer shown: the API no longer returns it.

## 0.1.0 - 2026-11-22

First release.

- `login` (password without echo or `--with-token`), `logout`, `whoami` and `profiles`.
- `projects list`, `board`, `tasks my`, `task show/create/status/comment` and `notifications`.
- Tables or `--json`; clear messages and exit codes for every API error.
- Tokens in the system keychain (libsecret, macOS Keychain) or a credentials file with permissions 600.
- Single-file executables for Linux, macOS and Windows.
