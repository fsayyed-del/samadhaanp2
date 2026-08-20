# ADR 003: Azure AD / Microsoft Entra ID Authentication

## Status
Accepted

## Context
Authorized health staff (Medical Officers and ART Counsellors) require enterprise-grade single sign-on (SSO) with institutional identity governance and role-based access control.

## Decision
1. Use Azure AD / Entra ID for user authentication via MSAL.js on frontend and JWT token validation on Fastify backend.
2. Require online authentication to establish a device session and download protected form definitions.
3. Once authenticated and cached, the PWA allows full offline survey operations.

## Consequences
- Enterprise RBAC enforcement on all protected server routes.
- Secure, short-lived token lifecycle.
