# Philippine LGU Website Comparison for Donsol

**Reviewed:** 1 December 2026  
**Purpose:** compare public information architecture and visible service paths with the Donsol homepage preview. This is a practical design review, not a legal, accessibility, security, or platform-compliance audit.

## Sites reviewed

- **Municipality of Daraga, Albay:** official homepage and its indexed service content. The homepage fetch timed out during this review, so the findings below use its official search-indexed page content rather than a complete visual inspection.
- **Legazpi City, Albay:** official site map and 2026 Citizen’s Charter page. These pages were accessible; the homepage itself timed out during the review.
- **Quezon City:** official QC e-Services information page. This is a larger-city example and should be treated as a feature reference, not a scale target for Donsol.
- **Donsol:** the local static homepage preview in this workspace.

The comparison focuses on site structure and service findability. It does not judge the peers’ complete mobile experience, WCAG conformance, back-end security, or the accuracy of every page.

## What the other LGUs make easy to find

| LGU | Visible pattern | Useful lesson for Donsol |
|---|---|---|
| Daraga | The indexed homepage gives a **Digital Services for Daragueños** area with distinct Business Permit, Planning & Development, and Engineering routes, plus apply/form actions. It also provides municipal location and contact information. | Give common tasks a direct route and name the responsible office. Donsol can do this with pages on its own site and the approved Citizen’s Charter; this does not require linking to the separate eLGU site. [Daraga official website](https://daraga.gov.ph/) |
| Legazpi | The site map separates About, Tourism, Business and Investments, Construction Permits, Online Services, Governance, Departments, News, and Transparency. Its transparency area links to FOI, financial reports, bids, public reports, the Citizen’s Charter, a city directory, and downloadable forms. Its 2026 Charter page groups documents by department. | Add a useful sitemap and a transparency hub. Build the Citizen’s Charter area around departments and services, with the edition/date visible, rather than leaving one anonymous file link as the only service reference. [Legazpi site map](https://legazpi.gov.ph/site-map/) · [Legazpi Citizen’s Charter](https://legazpi.gov.ph/governance-citizens-chapter/) |
| Quezon City | Its government navigation exposes departments, city directory, organizational chart, public notices, guides, FAQs, media, calendar, and visitor information. Its e-Services page explains what transactions it supports and gives a phone help line and an in-person option. | Make help and official alternatives visible. For Donsol, include verified municipal contacts, FAQs, notices, and manual/offline options; add online transactions only when the Municipality owns or approves the destination and can support it. [QC e-Services](https://quezoncity.gov.ph/program/qc-eservices/) |

## Donsol preview compared with those patterns

The current preview already has a clear municipal identity, a service-first hero, common-task shortcuts, a direct Citizen’s Charter document link, an official Tourism link, a notice-board placeholder, contact numbers flagged for confirmation, and accessibility-focused styling.

It is still an honest preview rather than a launch-ready information portal. Its main gaps are:

1. **Service detail:** business permits, civil registry, taxes, engineering, health, social services, and other common tasks do not yet have approved Donsol service pages with steps, fees, timeframes, forms, and an owning office.
2. **Government information:** no approved mandate, organizational structure, office directory, barangay information, or FAQ content has been supplied.
3. **Notices:** the preview has no real e-Bulletin content, categories, timestamps, issuing-office details, archive, or correction process.
4. **Transparency:** procurement, budgets, ordinances, reports, FOI, and API destinations still need authoritative links and content owners.
5. **Contact and urgent help:** the preview has two phone numbers awaiting confirmation, but no verified office hours, addresses, departmental lines, or emergency/disaster contacts.
6. **Feedback and policies:** feedback controls are disabled; approved privacy, accessibility, and contact/reporting pages are still needed.
7. **Search coverage:** search currently covers only the few preview entries. It needs to search approved service pages, notices, offices, FAQs, and documents as those are added.

The IRR of RA 12254 makes the notice board, public-information/API access, directory, accessibility, citizen feedback, procurement, and ongoing site maintenance part of the government website context. Those are content and operating responsibilities as well as design features. [Supreme Court E-Library: IRR of RA 12254](https://elibrary.judiciary.gov.ph/thebookshelf//showdocs/2/101634)

## Recommended improvements, in priority order

### Before launch

1. **Build a real Service Directory on `donsol.gov.ph`.** Start with the highest-demand services. Each page should state who the service is for, requirements, steps, fees, processing time, responsible office, how to apply in person, and any approved online route. Use the current Citizen’s Charter as the source of truth.
2. **Replace generic “Find an office” content with a verified directory.** Include office purpose, address, hours, phone/email, services, and the date the office last reviewed the page. Add the organizational chart and mandate/mission link.
3. **Create a maintained Notices / e-Bulletin Board.** Show issuing office, title, posting date and time, validity/deadline, attached document, and archive status. Confirm who may publish or amend a notice and how the record is preserved.
4. **Add a Transparency hub.** Provide approved links to procurement notices, budgets and financial reports, ordinances/resolutions, FOI guidance if applicable, and open datasets/API. Put an “updated” date on frequently changing resources.
5. **Add an urgent advisory pattern.** Keep it hidden when there is no active alert. When active, show the responsible office, timestamp, affected areas if verified, expiry/review time, and where residents can get help. Prepare verified emergency and disaster contacts before enabling it.
6. **Finish the help and policy layer.** Add approved FAQs, a full sitemap, privacy notice, accessibility statement/reporting route, and feedback channel. Keep traditional or manual service options visible for residents who cannot use online services.
7. **Confirm the Citizen’s Charter file.** The preview points directly to the Charter file on Google Drive, avoiding a link to the eLGU homepage. Confirm that it is the current approved edition, remains publicly accessible, and is authorized for use. If DICT/LGU hosting permits, prefer a durable copy on the official municipal domain.

### After the core portal is populated

- Roll out consistent department pages, starting with one office and an accountable content owner.
- Add English and Filipino for priority service content; add Bikol when translations can be reviewed and maintained.
- Expand search across approved service, notice, office, FAQ, and document content.
- Add only integrations that the LGU ICT, privacy, records, and service owners have approved and can maintain.

## Recommendation on scope

Keep the main page focused on Donsol’s own authoritative information. Do **not** link to the separate eLGU website, per the user’s direction. The existing Tourism page may remain a clearly labeled external destination, and the Citizen’s Charter can be linked directly to its document file.

