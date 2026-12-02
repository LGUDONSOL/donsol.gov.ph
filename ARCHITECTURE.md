# Architecture Assessment

**Date:** 2 December 2026  
**Status:** Local public-site prototype; production architecture is not selected.

## What exists

The workspace contains a static homepage, eight department pages, a Municipal Projects page, a shared stylesheet, and a shared JavaScript file. There is no package manifest, server application, database, authentication, content-management system, API, deployment configuration, or automated pipeline. The municipal hall image and seal are present in the project assets.

The existing page is therefore suitable for a fast, reviewable visual prototype. It cannot safely support the requested administrative CMS, official publication workflow, API, online applications, or integrations.

## Recommendation

Keep the first design and content review as plain HTML, CSS, and JavaScript. This keeps the prototype portable, quick to load, easy to inspect, and free of vendor assumptions. Use the approved hosting requirements and content ownership model to choose the production platform before expanding the prototype into a CMS.

Do not select Next.js, Laravel, WordPress, a database, or an identity provider until the municipal ICT owner confirms:

1. Whether hosting is DICT Government Web Hosting Service, eGovWeb, another government-approved host, or an LGU-managed environment.
2. Current DICT website-modernization, cybersecurity, accessibility, and template requirements.
3. Supported server languages, database engines, deployment process, and long-term maintenance owner.
4. Whether the site must integrate with eGovPH, eLGU, PhilGEPS, the FDP Portal, or other authorized platforms.
5. Which offices own content, who approves publication, and who operates incident response.

If the approved host is restricted to PHP/MySQL, a supported PHP CMS or Laravel/Blade may fit better than a Node-based framework. If the approved environment supports Node.js and the LGU has staff to maintain it, Next.js with TypeScript is a candidate. If DICT requires a specific Government Web Template or eGovWeb-managed publishing environment, that requirement takes precedence over either option.

## Current boundaries

Implemented in the prototype:

- Static homepage and shared visual patterns.
- Municipal office directory with eight draft department pages and a link to the existing Tourism website.
- Municipal Projects preview with stage filters, example milestones, and fictional physical accomplishment figures. All project cards are available when JavaScript is disabled.
- Homepage ticker, notice window, and inline list driven by static records in `index.html`. An independent seasonal ticker greeting leaves the Mayor’s welcome as the default window when no public notice is active.
- Responsive navigation, section indication, modest reveal effects, and back-to-top navigation.
- Direct links to verified public destinations.

Not implemented:

- CMS, role-based access control, approval workflow, database, or audit log.
- Administrative e-Bulletin Board publishing, approvals, archival, and audit workflow.
- Site-wide search; add it when verified content and an owned search index are available.
- Verified office contacts, verified service pages, or searchable municipal records.
- Public data API, feedback collection, analytics, or personal-data processing.
- Online applications, appointments, payments, or status tracking.
- Production hosting, CI/CD, backups, monitoring, or incident response.

## Future content model

When an approved CMS is selected, model services, notices, offices, documents, tourism pages, and policy pages as structured content. Each record should include a responsible office, source, approval status, publication date, last-verified date, and archival/expiry rules. Enforce review and publication permissions server-side.

## Deployment and rollback

Use a protected staging environment and publish only after the launch gates in DEPLOYMENT.md are complete. Preserve the current maintenance page and DNS until the authorized LGU approves a release. Prepare a tested backup and rollback path before any production migration.
