# Project Roadmap

**Current status:** Phase 1 discovery recorded; Phase 2 homepage foundation in progress. The project has not been deployed.

## Phase 1 — Discovery and architecture

**Completed for the local prototype**

- Inspected the workspace and existing static HTML/CSS/JavaScript.
- Located the provided hall photo and municipal seal.
- Recorded the lack of hosting, CMS, database, and administrative workflow information.
- Collected official legal and technical reference copies and identified a DICT guidance verification gap.
- Documented architecture and launch dependencies.

**Open**

- Confirm the hosting provider, GWHS/eGovWeb requirements, and current DICT supplemental standards.
- Name the LGU ICT owner, content approvers, records owner, and privacy/security contacts.

## Phase 2 — Design system and homepage

**Implemented in the current preview**

- Responsive masthead, hero, service shortcuts, notices empty state, transparency links, Tourism path, directory placeholder, footer, and accessibility notes.
- Use of supplied local assets, high-priority hero loading, reduced-motion behavior, and local search.
- Search supports multiword queries and routes to included information or approved public portals.
- Unverified phone numbers have been removed pending municipal confirmation.

**Open**

- Review the visual direction and proposed editorial copy with LGU communications.
- Confirm the seal master and allowed production usage.
- Complete WCAG 2.2 AA review and test at the agreed device sizes.

## Phase 3 — Complete public website

- Build Government, service, notice, transparency, Tourism, contact, privacy, and accessibility pages using reusable patterns.
- Add only office-approved content with source, owning office, approval status, and last-verified date.
- Confirm public API and eGovWeb/eGovPH integration requirements before implementation.

## Phase 4 — Administration system

- Choose an approved CMS and identity provider based on hosting confirmation.
- Implement server-enforced roles and Draft → Review → Approval → Published → Archived workflow.
- Add secure document management and auditable notice publishing only after Records/Legal and ICT approval.

## Phase 5 — Security and quality assurance

- Add unit/integration/end-to-end tests appropriate to the selected stack.
- Complete accessibility, mobile, performance, cross-browser, privacy, and security review.
- Test upload controls, backups, restoration, and operational recovery when those systems exist.

## Phase 6 — Deployment preparation

- Obtain formal LGU and DICT/ICT approvals.
- Prepare staging, backup, migration, monitoring, and rollback plans.
- Deploy only after content, privacy, security, accessibility, and operational gates are signed off.
