# Alliance Field Forms — Technical Architecture Document

## 1. System Overview

Alliance Field Forms is a secure, mobile-first, offline-first Progressive Web Application (PWA) designed for structured healthcare programme surveys in low-connectivity ART (Antiretroviral Therapy) Centres across India.

### High-Level Architecture

```
                                  +---------------------------------------+
                                  |           Microsoft Entra ID          |
                                  |      (OIDC / PKCE / JWT Tokens)       |
                                  +-------------------+-------------------+
                                                      |
                                                      v
+-----------------------------+       HTTPS / JSON API       +-------------------------------+
|     Next.js 14 App (PWA)    | ---------------------------> |       Fastify REST API        |
| - Service Worker Shell      |      Authorization: Bearer   | - Microsoft Entra ID JWT Auth |
| - IndexedDB (Dexie) Store   |      Idempotency-Key: <uuid> | - Atomic ACID Transaction     |
| - Offline Autosave & Queue  |                              | - Schema & Rules Validation   |
| - Entra ID Auth Context     |                              | - Canonical PostgreSQL Layer  |
+-----------------------------+                              +---------------+---------------+
                                                                             |
                                     +---------------------------------------+---------------------------------------+
                                     | (Internal VNet / Private Network)                                             | (Transactional Outbox)
                                     v                                                                               v
             +-----------------------------------------------+                               +-------------------------------+
             |      Internal Canonical PostgreSQL 16         |                               |  Google Sheets Export Worker  |
             | - Azure Database for PostgreSQL Flexible      |                               | - Transactional Outbox Poll   |
             |   Server (Production Private Endpoint)        |                               | - Idempotent Sheet Upsert     |
             | - Self-Hosted PostgreSQL Container + PVC      |                               | - Protected Submission_Index  |
             | - Immutable Form & Lookup Versioning          |                               +---------------+---------------+
             | - Idempotency & Audit Trail Records           |                                               |
             +-----------------------------------------------+                                               v
                                                                                             +-------------------------------+
                                                                                             |     Google Sheets Workbook    |
                                                                                             |  (Downstream Reporting Only)  |
                                                                                             +-------------------------------+
```

---

## 2. Storage & Canonical Data Boundaries

1. **PostgreSQL as Sole Canonical Source of Truth**:
   - All completed survey submissions, versions, user identities, and audit records are canonically recorded in PostgreSQL.
   - Zero third-party proprietary database services (No Supabase dependency).
   - Configured via standard `DATABASE_URL`.
2. **Google Sheets as Downstream Reporting Projection**:
   - Google Sheets is strictly an asynchronous projection populated via transactional outbox (`export_jobs`).
   - Outages or rate limits in Google Sheets NEVER block or fail canonical survey acceptance.
   - Idempotency in Google Sheets is guaranteed via `Submission_Index` tab mapping.

---

## 3. Microsoft Entra ID Authentication & RBAC

1. **Client Authentication (Next.js PWA)**:
   - Implements OpenID Connect (OIDC) Authorization Code Flow with PKCE (Proof Key for Code Exchange).
   - Generates high-entropy code verifier and SHA-256 code challenge.
   - Offline-resilient user session caching in IndexedDB / LocalStorage.
2. **Server Authentication (Fastify API)**:
   - Validates Entra ID JWT access tokens via cryptographic signature, tenant issuer verification (`https://login.microsoftonline.com/{tenantId}/v2.0`), audience check (`api://alliance-field-forms`), expiry, and `roles` claims.
3. **RBAC Roles**:
   - `enumerator`: Can submit surveys and access public lookup catalogues.
   - `supervisor`: Can view submissions and facility status.
   - `administrator`: Can publish immutable form/lookup versions and retry export outbox jobs.
   - `reporting_viewer`: Read-only access to reporting endpoints.
