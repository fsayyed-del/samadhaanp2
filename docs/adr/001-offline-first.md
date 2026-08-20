# ADR 001: Offline-First Architecture via IndexedDB & Dexie

## Status
Accepted

## Context
Survey enumerators and ART counsellors operate in health facilities with unstable or absent cellular connectivity. Traditional web applications fail or lose state during network dropouts.

## Decision
1. Use IndexedDB (managed via Dexie) as the client-side transactional store for drafts, form definitions, master lookups, and the local submission outbox.
2. Form lifecycle: Local save on every change (debounced 1.5s) -> Local submit into immutable outbox (`ready_to_sync`) -> Sync Engine transmits with UUID `submission_id` and `idempotency_key` -> Transition to `synced` only upon verified server HTTP 200/201 response.
3. Network indicator is never trusted alone; client verifies reachability via `GET /v1/sync/health`.

## Consequences
- 100% data recoverability through device restarts, app closures, and airplane mode.
- Zero server dependency to start, complete, and queue surveys.
