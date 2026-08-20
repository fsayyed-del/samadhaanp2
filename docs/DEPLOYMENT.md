# Alliance Field Forms — Deployment & PostgreSQL Operational Guide

## 1. Supported Deployment Modes

Alliance Field Forms supports two enterprise deployment modes. In both modes, canonical PostgreSQL is internal and never exposed to the public internet.

---

### Mode A: Production Preferred — Azure Database for PostgreSQL Flexible Server

#### Architecture
- **Service**: Azure Database for PostgreSQL Flexible Server (PostgreSQL 16)
- **Networking**: Delegated VNet Subnet integration or Azure Private Endpoint. No public IP access.
- **Storage**: Geo-redundant storage with automated daily snapshots and point-in-time restore (PITR) up to 35 days.
- **High Availability**: Zone-redundant HA with automatic failover.

#### Setup Instructions via Azure CLI:
```bash
# 1. Create Resource Group and Virtual Network
az group create --name rg-alliance-forms-prod --location centralindia
az network vnet create --resource-group rg-alliance-forms-prod --name vnet-aff-prod --address-prefixes 10.0.0.0/16
az network vnet subnet create --resource-group rg-alliance-forms-prod --vnet-name vnet-aff-prod --name snet-postgres --address-prefixes 10.0.1.0/24 --delegations Microsoft.DBforPostgreSQL/flexibleServers

# 2. Provision PostgreSQL Flexible Server with Private VNet Integration
az postgres flexible-server create \
  --resource-group rg-alliance-forms-prod \
  --name aff-postgres-prod \
  --location centralindia \
  --vnet vnet-aff-prod \
  --subnet snet-postgres \
  --admin-user affadmin \
  --admin-password 'YourSecurePasswordHere' \
  --sku-name Standard_D2s_v3 \
  --tier GeneralPurpose \
  --version 16 \
  --storage-size 128 \
  --high-availability ZoneRedundant

# 3. Create Database and Run Migrations
az postgres flexible-server db create \
  --resource-group rg-alliance-forms-prod \
  --server-name aff-postgres-prod \
  --database-name alliance_field_forms

# Execute migration runner inside VNet
export DATABASE_URL="postgresql://affadmin:YourSecurePasswordHere@aff-postgres-prod.postgres.database.azure.com:5432/alliance_field_forms?sslmode=require"
./infra/postgres/scripts/init.sh
```

---

### Mode B: Self-Hosted / Container Mode

#### Architecture
- Dedicated PostgreSQL 16 Alpine container instance.
- Persistent named volume (`aff_pgdata` / Kubernetes PVC).
- Bound only to internal bridge network (`127.0.0.1` or ClusterIP). No public port mapping.

#### Podman / Docker Compose:
```bash
cd deploy/containers
podman-compose -f podman-compose.local.yml up -d
```

#### Kubernetes / AKS StatefulSet:
```bash
kubectl apply -f infra/postgres/migrations/001_initial_schema.sql
kubectl apply -f deploy/aks/postgres-statefulset.yaml
```

---

## 2. Backup and Disaster Recovery Procedures

### Automated Backup (`infra/postgres/scripts/backup.sh`)
Executes `pg_dump` with gzip compression, generates SHA256 checksum, and enforces retention policy:
```bash
export DATABASE_URL="postgresql://user:password@host:5432/alliance_field_forms"
export BACKUP_RETENTION_DAYS=30

./infra/postgres/scripts/backup.sh /var/backups/alliance-forms/postgres
```

### Database Restore (`infra/postgres/scripts/restore.sh`)
Verifies checksum, prompts for explicit confirmation, and executes transactional `psql` restore:
```bash
export DATABASE_URL="postgresql://user:password@host:5432/alliance_field_forms"

./infra/postgres/scripts/restore.sh /var/backups/alliance-forms/postgres/alliance_field_forms_20260820_000000Z.sql.gz
```
