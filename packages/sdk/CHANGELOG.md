# Changelog

All notable changes to `@mopux/sdk` are documented here. The project follows [Semantic Versioning](https://semver.org/).

## Unreleased

## 0.3.0 - 2026-11-30

Targets Mopux API 1.5.0.

### Added

- Expose `is_delayed` on task responses and webhook task payloads.
- Accept `delayed` as a task status filter on the project board and My Tasks.

### Removed

- **Breaking:** Removed task status `-1`. Read the task's delay flag alongside its status.

- **Breaking:** Removed `tasks.assign()` (the `PATCH /tasks/{taskId}/assign` endpoint) and its `assignee_id` parameter. Use `update()` with `assignees` to add, remove, or replace task assignees.
- **Breaking:** Removed `assigned_to` from task responses and webhook task payloads, and `assigned_to` and `old_assigned_to` from project activity. Read task assignees from `assignees`.

## 0.2.0 - 2026-11-25

Targets Mopux API 1.3.0 (Mopux 1.14.0).

- Added Web Crypto signature verification and typed parsing for incoming Mopux webhooks.
- Synced OpenAPI 1.3.0, including webhook payloads and project activity updates.

## 0.1.0 - 2026-11-22

First release.

- Client for the Mopux API v1 (spec 1.2.0): all 71 operations, with types generated from the OpenAPI spec.
- `Mopux.login()`, token functions, `withToken()`.
- `Page` with lazy `iterate…()` helpers; accepts Laravel pagination, page fields and the plain lists of API 1.1.
- Typed errors, including `AuthorizationError.isPlanRestriction()` / `isBillingBlocked()` and `UncertainWriteError`.
- Retries for 429 and failed reads; writes are never retried.
- `Upload` for task documents and comment attachments.
- `MockFetch` in `@mopux/sdk/testing`.
