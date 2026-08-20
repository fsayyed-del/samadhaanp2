# ADR 004: Azure Container Apps as Initial Container Platform

## Status
Accepted

## Context
Initial production deployment requires container orchestration, automatic TLS, zero-maintenance scaling, and Key Vault integration without Kubernetes cluster management overhead.

## Decision
1. Deploy Fastify API and Sheets Export Worker containers onto Azure Container Apps initially.
2. Keep production-ready AKS manifests in `deploy/aks/` for future enterprise scale or private VNet requirements.
3. Build local and CI images using Podman/Docker.

## Consequences
- Fast deployment lifecycle with native Key Vault secret references.
- Zero Kubernetes operational overhead for pilot and initial scale.
