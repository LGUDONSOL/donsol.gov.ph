# Deployment Readiness

**Status:** Local preview only. No production deployment is configured or authorized.

## Local preview

~~~powershell
python -m http.server 8765
~~~

Open http://localhost:8765. This simple server is for local review only; it is not an approved production server.

## Hosting decision gate

Before creating a production build, the municipal ICT owner must confirm the existing hosting provider, current DICT/GWHS/eGovWeb rules, CMS or government-template requirements, server capabilities, approved domain configuration, and integration requirements. The E-Governance Act IRR calls for DICT web, accessibility, and cybersecurity standards. A focused public-source search did not establish whether the supplemental standards or the LGDSS have since been formally issued; the LGU should verify with DICT and DILG.

## Production launch checklist

- Obtain written launch approval from the authorized LGU owner.
- Confirm official hosting, CMS/template, eGovWeb path, DNS ownership, TLS, and government email records.
- Keep the existing maintenance page available as a rollback target until cutover is approved.
- Approve the homepage, branding, privacy notice, accessibility statement, and official social/link destinations.
- Verify the Citizen’s Charter version, service records, office directory, contact information, and transparency links with their owning offices.
- Approve the notice/e-Bulletin Board publishing, correction, expiry, retention, and archive process with Records/Legal.
- Have the Data Protection Officer review any planned feedback, analytics, cookies, or forms.
- Complete security, accessibility, content, cross-browser, and performance reviews.
- Configure backups and rehearse restoration; document release and rollback steps.
- Remove noindex only from the approved production site; keep all staging sites non-indexable.
- Verify the resulting site, links, headers, search indexing status, and mobile layout after release.

## Current limitations

There is no build pipeline, production host, CMS, database, environment-variable set, TLS configuration, backup service, monitoring, or rollback automation in this prototype. Do not point the live domain to this folder.
