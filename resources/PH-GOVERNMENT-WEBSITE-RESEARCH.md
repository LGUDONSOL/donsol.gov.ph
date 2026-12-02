# Philippine Government Website Research for Donsol

**Research date:** 1–2 December 2026
**Purpose:** prepare a requirements-aware direction before any code is written.

This note is a practical summary of public sources, not a legal opinion or a compliance certificate. The LGU's authorized ICT, records, privacy, cybersecurity, and communications officers should validate applicable issuances and the final content.

## What the current rules indicate

### E-Governance Act and IRR

Republic Act No. 12254 covers local governments as well as national government entities. Sections 20–22 of its implementing rules call for a maintained website and e-Bulletin Board that are functional, mobile-friendly, secure, accessible, and regularly updated. They identify these minimum website elements:

- Clear links to the LGU's mandate/authority and organizational structure, FAQs and common public concerns, and relevant e-government service portals.
- Public information access through an API.
- An up-to-date directory for offices and officials, subject to the Data Privacy Act.
- Compliance with the Philippine Web Accessibility Policy or relevant DICT issuance.
- Real-time citizen feedback integrated into e-government platforms, with aggregated results published quarterly.
- Procurement notices and monitoring platforms in line with the New Government Procurement Act.
- Website-owner and hosting-provider contacts, plus the agency CISO/CSIRT contact for NCERT coordination.
- Publication of notices and documents on the official website, e-Bulletin Board, and verified official government social accounts, alongside any other publication method required by law.

The IRR also directs DICT to publish supplemental technical standards for website modernization and e-Bulletin Boards, including cyber-hygiene requirements, within 90 days of the IRR's effectivity. The public search for this resource pack did not surface a later DICT technical issuance. **This is an unresolved verification item, not proof that none exists.** Ask DICT Regional Office V or the LGU ICT office for the current standard before selecting hosting or building integrations.

The IRR further directs DICT and DILG to publish a Local Government Digital Service Standard within one year of the IRR's effectivity. Confirm the official effectivity date and whether a standard has since been issued before finalizing service scope.

### Accessibility

NCDA/DICT Memorandum Circular 2017-004 expressly covers LGUs and adopts WCAG 2.0 as the Philippine Web Accessibility Policy standard. W3C's current WCAG 2.2 guidance is backward-compatible with 2.0/2.1 and recommends that sites adopt 2.2 as their new target. **Recommendation:** aim for WCAG 2.2 Level AA, while keeping the legal basis and the chosen engineering target clearly distinguished.

Practical consequences include semantic headings, keyboard-accessible menus and controls, visible focus, sufficient contrast, text alternatives for meaningful images, accessible forms and PDFs, and testing with screen readers and reduced-motion settings. An accessibility statement should provide a way to report barriers.

### Privacy and service delivery

The Data Privacy Act applies if the site collects or processes personal information. Feedback forms, contact forms, analytics, cookies, and service requests need a defined purpose, a clear privacy notice, data minimization, retention rules, access controls, and review by the LGU Data Protection Officer. Do not place personal or sensitive data in a public API or public feedback dashboard.

Republic Act No. 11032 is also a useful reference for making service information clear and usable. Keep current, office-approved requirements, steps, fees, and service times easy to find; avoid making a visitor infer a process from a promotional page.

### Government Website Template and hosting

The Government Website Template Design (GWTD) Annex C v1.6 is a historical DOST-ICTO document dated 2014. It describes shared structure, content, accessibility, and design principles and advocates the template to LGUs. The Supreme Court E-Library copy of ICT Memorandum Circular 2015-001 says GWHS-hosted sites must use a GWTD-conforming template and meet the relevant technical and security guidelines. It specifically says LGUs are encouraged to use GWHS at their own instance. Treat these as important historical/currently-listed references, not proof of the exact rule or template Donsol must follow in 2026.

The 2026 E-Governance Act IRR points toward consolidation through eGovWeb and directs DICT to issue supplemental web-modernization standards. Confirm the present hosting rule, whether the approved Donsol domain/DNS is already associated with GWHS, the required CMS/template, approved architecture, and the eGovWeb/eLGU integration path with DICT and the municipal ICT owner before implementation. Do not assume a consumer cloud host is acceptable.

An iGovPhil GitHub repository publishes a GWT WordPress 26.0.0 release. The archive is stored here for inspection only. A template release is not, by itself, evidence of current DICT approval or accessibility/security compliance; review its dependencies and configuration before any use.

## Donsol's current public web presence

At the time checked, the main [donsol.gov.ph](https://www.donsol.gov.ph/) page showed a maintenance notice. The user clarified that this is an intentional placeholder on an approved domain while the main municipal site is being prepared. The [Tourism page](https://www.donsol.gov.ph/Tourism.html) is already reachable under the same domain and includes visitor guidance, accommodations, contacts, privacy/accessibility links, and a tourism feedback form. A separate [Donsol eLGU information page](https://elgu-donsol-sorsogon-news.e.gov.ph/home) is also publicly reachable. This is included here as research context only; per the user's direction, the main portal does not link to that separate site. The public page also exposes a direct link to the Citizen's Charter document.

**Recommendation:** build the main municipal portal first and establish reusable department pages under one site identity. Link to the existing Tourism page and to the Citizen’s Charter document directly. Per the user’s direction, do not link the separate eLGU website from the main portal. Confirm the authoritative source for notices, office directory, and feedback with the Municipality.

## Suggested direction for the main portal

Prioritize residents and businesses, with visitors as a clear secondary path. A practical first release could include:

1. A compact, accessible header and navigation with a visible search and language choices.
2. An emergency/urgent notice area with a responsible publishing office and expiry/review date.
3. Direct links for common resident and business tasks, each leading to an authoritative municipal service page, document, approved platform, or verified offline contact. For Donsol, do not link the separate eLGU website unless the Municipality later approves that destination.
4. A searchable e-Bulletin Board with dated notices, announcements, public documents, and procurement links.
5. Office and official directory, mandate/structure, FAQs, Citizen's Charter, transparency and procurement resources.
6. A privacy-aware feedback route, plus a process for quarterly aggregation and publication.
7. A public data/API landing page that only exposes approved non-personal datasets.
8. Department pages that share one navigation and design system; give each department a clear owner, contact, services, notices, and last-reviewed date.

Use a restrained civic design with good contrast and readable type. The provided seal is visually detailed and has a large square treatment; ask for the LGU-approved vector or transparent master before making a small header logo or favicon. Do not redraw or recolor an official seal without authorization.

For language, English and Filipino are reasonable starting points. Add Bikol translations for high-value services and urgent public guidance if the LGU can maintain them accurately.

## Critique and risk to avoid

A polished homepage alone will not meet the actual need. The Act requires current records, APIs, feedback, e-Bulletin publication, and security/privacy ownership; those depend on staff, processes, and approved systems. Department pages are a sound direction, but separate designs and editing flows for each office can create inconsistent navigation, outdated contacts, and uneven accessibility. Use one shared page pattern and publishing workflow, with each department accountable for its information.

Start as a content and service directory linked to official platforms. Add transactions only when the LGU confirms integration requirements, data flows, privacy review, security responsibility, and support ownership.

## Official and primary references

### Locally downloaded

- [Republic Act No. 12254 — DICT-hosted PDF](official/RA-12254-2025-DICT-copy.pdf), [Lawphil PDF copy](official/RA-12254-2025.pdf), and [Lawphil HTML copy](official/RA-12254-2025.html).
- [Implementing Rules and Regulations of RA 12254 — DICT-hosted PDF](official/DICT-RA-12254-IRR-2026.pdf) and [Lawphil HTML copy](official/IRR-RA-12254-2026.html).
- [DICT ICT Memorandum Circular 2015-001 — GWHS rules](official/DICT-ICT-MC-2015-001-GWHS.html).
- [GWT WordPress 26.0.0 release archive — unmodified reference copy](templates/GWT-WordPress-26.0.0.zip).
- [NCDA/DICT Memorandum Circular 2017-004 — Philippine Web Accessibility Policy](official/NCDA-MC-2017-004.html).
- [W3C Web Content Accessibility Guidelines 2.2](official/W3C-WCAG-2.2.html).
- [Republic Act No. 10173 — Data Privacy Act](official/RA-10173-Data-Privacy-Act.html).
- [Republic Act No. 11032 — Ease of Doing Business and Efficient Government Service Delivery Act](official/RA-11032-Ease-of-Doing-Business.html).

### Online references

- [Supreme Court E-Library: ICT MC 2015-001 on GWHS](https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/70583)
- [Supreme Court E-Library: IRR of RA 12254](https://elibrary.judiciary.gov.ph/thebookshelf//showdocs/2/101634)
- [Lawphil: IRR of RA 12254](https://lawphil.net/statutes/repacts/ra2026/irr_12254_2026.html)
- [NCDA: Memorandum Circular 2017-004](https://ncda.gov.ph/memorandum-circular-no-2017-004-prescribing-the-philippine-web-accessibility-policy-and-adopting-for-this-purpose-iso-iec-405002012-information-technology-w3c-web-content-accessibility-gu/)
- [W3C: WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [NPC: Data Privacy Act](https://privacy.gov.ph/Data-Privacy-Act/)
- [NPC: Privacy Toolkit](https://privacy.gov.ph/wp-content/uploads/2022/01/3rdToolkit_0618.pdf) — online reference; direct local download was blocked by the source host during collection.
- [Lawphil: RA 11032](https://lawphil.net/statutes/repacts/ra2018/ra_11032_2018.html)
- [PCO: Administrative Orders archive](https://pco.gov.ph/administrative-orders/) — lists AO No. 39, s. 2013; verify current hosting instructions with DICT.
- [GWTD Annex C v1.6 mirror](https://www.ycdc.gov.mm/library/GWTD.pdf) — the document identifies DOST-ICTO/ASTI/iGovPhil as issuer and is dated 2014; the original `i.gov.ph` file link cited by DILG was unavailable during collection, and a complete mirror download did not finish.
- [iGovPhil GWT WordPress repository](https://github.com/iGovPhil/gwt-wordpress) and [releases](https://github.com/iGovPhil/gwt-wordpress/releases) — the 26.0.0 ZIP is saved in `templates/` for reference only.

## Decisions needed before production launch

- Identify the municipal content owner and approver for public notices, service pages, the office directory, and emergency updates.
- Provide approved service information, office contacts, Citizen's Charter source, procurement/transparency links, and official social accounts.
- Confirm the approved hosting/eGovWeb/eLGU/API approach with the LGU ICT owner and DICT/DILG.
- Confirm whether online feedback should be anonymous, identifiable, or split by purpose; have the DPO approve the design.
- Provide the approved seal master and any official brand guidance.

The agreed scope is the main municipal portal, with shared patterns for future department pages and the existing Tourism page linked as a separate destination initially. The user approved a local static front-end implementation. The preview now lives in the workspace root; it has not been deployed. The two telephone numbers found on a separate eLGU page have been removed from the new homepage until the Municipality verifies them. Formal notices, verified department records, Donsol-specific transparency destinations, official privacy/accessibility pages, and feedback/API integrations remain pending. The DICT hosting, modernization, and cyber-hygiene requirements are unresolved and must be confirmed before production deployment.

## Research update — 2 December 2026

The implementation pass added official E-Library copies of RA 7160, RA 12009, and the IRR of RA 12009 under the official folder. RA 12009 and its IRR are relevant to procurement disclosure; the homepage links to the public PhilGEPS portal, but does not reproduce procurement records.

DILG-NCR identifies Memorandum Circular 2024-021 as the revised Full Disclosure Policy and FDP Portal guidelines. The site links to the DILG Full Disclosure Policy Portal. The Donsol-specific FDP record and required link ownership still need confirmation from the municipal accountant or FDP focal person.

The current RA 12254 IRR confirms that official websites are an initial public information channel and points to DICT web, accessibility, and cybersecurity standards. It also directs DICT/DILG work on supplemental technical standards and a Local Government Digital Service Standard. A focused public search on 2 December 2026 did not establish whether the expected supplemental DICT standards or LGDSS have been issued. The issuance status must be confirmed directly with DICT Regional Office V and the Donsol ICT owner before finalizing the production architecture.

The separate eLGU website is not linked from the main portal. The main homepage may continue linking to the existing Donsol Tourism page and the direct Citizen’s Charter document after both destinations and the Charter edition are confirmed for launch.
