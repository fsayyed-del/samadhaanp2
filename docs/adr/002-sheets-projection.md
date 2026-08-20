# ADR 002: Google Sheets as Asynchronous Reporting Projection

## Status
Accepted

## Context
Programme managers require real-time spreadsheet visibility for analysis and operational dashboards. However, third-party spreadsheet APIs introduce rate limits, latency, potential quota outages, and lack ACID transactional guarantees.

## Decision
1. Internal PostgreSQL (Azure Database for PostgreSQL Flexible Server or dedicated container) is the sole canonical, authoritative transactional data store.
2. Google Sheets is treated strictly as an asynchronous downstream reporting projection.
3. Successful acceptance of a survey by the API completes independently of Google Sheets availability. An export job is placed into a transactional outbox (`export_jobs` table) and processed by a dedicated worker.
4. The worker uses a hidden/protected `Submission_Index` sheet mapping to guarantee idempotent row upsert and eliminate duplicate reporting rows on retry.

## Consequences
- Survey submissions never fail due to Google Sheets outages or rate limits.
- Zero Google credentials exist in the client bundle.
- Canonical PostgreSQL records remain consistent under all failure modes.
