# Threat model (STRIDE)

- **Spoofing** - reps only see their org's accounts, leads and deals.
- **Tampering** - deal amounts are integer cents; stage probabilities are admin-managed.
- **Repudiation** - `audit_log` records actor + action for deal and stage changes.
- **Information disclosure** - contact PII is scoped per account owner/team.
- **Denial of service** - list endpoints are paginated and indexed.
- **Elevation of privilege** - admin/manager/rep roles gate forecast and quota edits.
