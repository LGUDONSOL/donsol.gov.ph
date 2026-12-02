# Government Compliance Matrix

**Review date:** 2 December 2026  
**Scope:** Initial static homepage preview. This matrix records design progress and dependencies; it is not a legal opinion or proof of compliance.

| Requirement / source | Current implementation | Status | Remaining action |
|---|---|---|---|
| RA 12254 and 2026 IRR: official information, mobile-friendly access, clear service directions, maintained site, e-Bulletin Board | Responsive homepage, service shortcuts, dated notice preview | Partial | Approve content owners and the notice publishing workflow, and verify outstanding public information and integration requirements |
| DICT website, accessibility, cybersecurity, and supplemental modernization standards referenced by the IRR | Static design uses semantic landmarks and basic accessibility states | Unverified | Ask DICT Regional Office V and the LGU ICT owner for current written standards, required template, and any subsequent issuance |
| Local Government Digital Service Standard (LGDSS) described in the IRR | No integrations or LGU digital transactions | Pending | Confirm with DICT/DILG whether the standard has been published and what applies to Donsol |
| Philippine Web Accessibility Policy, NCDA/DICT MC 2017-004 (WCAG 2.0) | Skip link, keyboard-reachable controls, visible focus, semantic headings, alt text, reduced motion | Partial | Run manual and automated accessibility review, assistive-technology checks, document review, and contrast verification |
| WCAG 2.2 Level AA | Used as the proposed engineering target | Not certified | Complete a criterion-by-criterion audit; do not claim compliance from these starter features |
| RA 11032 service transparency and Citizen’s Charter | Direct link to the known Citizen’s Charter document; service details are withheld pending confirmation | Partial | Confirm current edition and ensure each published service matches its approved Charter entry |
| RA 10173 Data Privacy Act and NPC issuances | No personal information is collected; feedback controls are disabled | Limited scope | DPO review before adding analytics, feedback, forms, accounts, or service requests |
| RA 7160 Local Government Code and local public records | Public-record categories are represented as pending links | Pending | Records/Legal and owning offices identify official records, retention, and publishing process |
| DILG Full Disclosure Policy, current reference DILG MC 2024-021 | Link to DILG Full Disclosure Policy Portal | Partial | Confirm current Donsol posting periods, official LGU portal record, and page-level links |
| RA 12009 and its IRR; PhilGEPS | Link to official PhilGEPS portal | Partial | Confirm Donsol’s current procurement notice workflow and any required local copies/links |
| Website owner, hosting owner, CISO/CSIRT contact and operational disclosure | No contacts supplied | Pending | Obtain authorized public contact and incident-response details before launch |
| eGovWeb / eGovPH integration | No integration is implemented | Pending | Obtain current DICT integration guidance and authorization; do not simulate an integration |

## Primary references

- [2026 IRR of RA 12254 — Supreme Court E-Library](https://elibrary.judiciary.gov.ph/thebookshelf//showdocs/2/101634)
- [RA 12254 — local DICT-hosted PDF copy](resources/official/RA-12254-2025-DICT-copy.pdf)
- [NCDA/DICT MC 2017-004 — Philippine Web Accessibility Policy](https://ncda.gov.ph/memorandum-circular-no-2017-004-prescribing-the-philippine-web-accessibility-policy-and-adopting-for-this-purpose-iso-iec-405002012-information-technology-w3c-web-content-accessibility-gu/)
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [RA 11032 — Lawphil](https://lawphil.net/statutes/repacts/ra2018/ra_11032_2018.html)
- [RA 10173 — National Privacy Commission](https://privacy.gov.ph/Data-Privacy-Act/)
- [RA 7160 — Supreme Court E-Library](https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/53542)
- [RA 12009 — Supreme Court E-Library](https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/97750)
- [IRR of RA 12009 — Supreme Court E-Library](https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/2/98454)
- [DILG-NCR Full Disclosure Policy program and MC 2024-021 reference](https://ncr.dilg.gov.ph/programs/)
- [PhilGEPS](https://philgeps.gov.ph/)
- [DICT ICT MC 2015-001 on Government Web Hosting Service — Supreme Court E-Library](https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/70583)

Downloaded copies of selected statutes and standards are kept in resources/official/. Review the issuing authority and current versions before making implementation decisions.
