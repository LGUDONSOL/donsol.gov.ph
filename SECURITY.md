# Security and Privacy Notes

**Status:** Static design prototype; not a security certification.

## Current data flows

The page is a static local preview. It has no login, database, file upload, API, form submission, analytics, cookies, payment, or collection of personal information. The feedback controls are disabled. Search is performed in the browser against a fixed public content index.

No security controls for a production server or CMS are configured here. In particular, the preview does not implement TLS, server headers, identity and access management, MFA, rate limiting, audit logging, backup, malware scanning, monitoring, or incident response.

## Risks and required controls before expansion

| Risk area | Current state | Required owner action |
|---|---|---|
| Administrative access | No admin interface exists | Select approved identity provider; require MFA and server-side role checks |
| Publishing integrity | No CMS or workflow exists | Assign content owners, reviewers, approvers, audit trail, and emergency publishing rules |
| Citizen personal data | No collection is enabled | DPO approves purpose, lawful basis, fields, notice, access, retention, deletion, and incident process before adding a form |
| Public files | No upload feature exists | Define file types, scanning/quarantine, size limits, metadata handling, and retention before uploads |
| Third-party links | Public links open separate government platforms | Recheck destination, TLS, current owner, and accessibility before launch |
| Availability | No production hosting or monitoring | Confirm government-approved hosting, backup, recovery objectives, incident contacts, and continuity plan |
| Dependencies | No third-party runtime packages | Review and monitor dependencies if a framework is approved later |
| Public API | None exists | Approve only non-personal datasets, authentication/rate limits if needed, schema, versioning, and ownership |

## Security references

- OpenAI Security Best Practices and Threat Model notes are retained under resources/skills/openai/ for developer reference.
- Use current OWASP guidance when the production platform and data flows are selected.
- Review the E-Governance Act IRR and current DICT cyber-hygiene standards with the municipal ICT owner before deployment.

Never put production credentials or sensitive data in the repository. Do not use hidden UI controls as authorization. Do not enable citizen feedback or transactions until the LGU approves and operates the complete workflow.
