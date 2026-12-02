# Municipality of Donsol — Government Portal Preview

This is a local design and front-end preview for the Municipality of Donsol, Sorsogon. It is not the production government website and does not yet publish verified LGU records.

## Run locally

From this folder, start the dependency-free preview server:

~~~powershell
python -m http.server 8765
~~~

Open http://localhost:8765 in a browser. Stop the server with Ctrl+C.

## Current implementation

- Responsive public homepage using the supplied municipal hall photograph and seal.
- [Municipal office directory](./index.html#office-directory) with eight department service guides. The guides link to Donsol’s 2025 Citizen’s Charter or, for Agriculture, official national resources.
- [Municipal Projects preview](./projects.html) with six fictional records across planning, bidding, starting, ongoing, and completed stages.
- Keyboard-accessible skip link, mobile navigation, focus styles, reduced-motion behavior, and section navigation.
- Search is intentionally omitted until enough verified information is available to make it useful.
- Links to the existing Donsol Tourism page, the direct Citizen’s Charter document, the DILG Full Disclosure Policy Portal, and PhilGEPS.
- Explicit empty states for notices and LGU content that is not yet verified.
- No CMS, login, database, API, personal-data collection, feedback submission, payments, or online transactions.

## Project references

- Architecture decision and deployment gates: ARCHITECTURE.md
- Compliance status and legal sources: COMPLIANCE.md
- Content verification register: CONTENT_REQUIREMENTS.md
- Current risks: SECURITY.md
- Roadmap: PROJECT_ROADMAP.md
- UI tokens: DESIGN_SYSTEM.md
- Test results: TEST_REPORT.md
- Downloaded standards and development guidance: resources/

## Run the checks

~~~powershell
python -m unittest discover -s tests -v
~~~

These dependency-free checks cover document structure and local references. They do not certify accessibility, security, legal compliance, or production readiness.

## Before public launch

The LGU ICT owner must confirm the required hosting, CMS/template, DICT standards, and eGovWeb integration path. The responsible offices must verify contacts, service requirements, notices, public records, and the current Citizen’s Charter. Records/Legal must approve official notice publishing rules; the Data Protection Officer must review any collection or feedback process. Do not remove the no-index preview status or change production DNS until the authorized LGU approves the launch plan.
