# Donsol Municipal Website — Homepage Blueprint

**Status:** Review draft  
**Prepared:** 1 December 2026  
**Scope:** Main municipal homepage and shared page patterns for future department pages  
**Approval state:** Design approved; implemented as a local static preview after user confirmation. Not deployed.

## Product direction

Make `donsol.gov.ph` the official front door for residents, businesses, and visitors: a place to find services, notices, offices, and municipal information, then continue to an approved municipal destination when one is confirmed. Start with the main portal and let departments grow into it using one common design and content pattern. Link to the existing Tourism page and to the Citizen’s Charter document directly. Do not link the separate eLGU website from this portal.

**Proposed promise:** “Serbisyo at impormasyon para sa bawat Donsolano.”  
**Supporting line:** “Find municipal services, official notices, office contacts, and local updates in one place.”

The homepage should answer three questions quickly:

1. What service or information can I find?
2. Which official office or system handles it?
3. How do I contact the LGU if I get stuck?

## Critical design recommendation

Do not lead with a large tourism carousel or a stack of promotional news. Those can make a municipal site look polished while hiding practical information and creating a heavy update burden. Put service search, urgent notices, office contacts, and the Citizen’s Charter path near the top. Use one genuine Donsol photo as supporting context, with no autoplay or rotating slides.

Treat the homepage as a maintained publishing product. A small, current set of verified information will serve people better than a broad directory with stale contacts. Every notice and service page needs a named owning office and a review date.

## Homepage wireframe

```text
┌──────────────────────────────────────────────────────────────┐
│ REPUBLIC OF THE PHILIPPINES  ·  MUNICIPALITY OF DONSOL       │
│ Skip to content                     Accessibility · Filipino │
├──────────────────────────────────────────────────────────────┤
│ [LGU SEAL]  MUNICIPALITY OF DONSOL, SORSOGON   [Search] [Menu]│
│             Home  Government  Services  Notices  Transparency │
│             Visit Donsol                                      │
├──────────────────────────────────────────────────────────────┤
│ [Only when needed: urgent advisory, source office, posted at] │
├──────────────────────────────────────────────────────────────┤
│ SERBISYO AT IMPORMASYON PARA SA BAWAT DONSOLANO              │
│ Find a service, official notice, office, or local update.     │
│ [What do you need today?____________________] [Search]       │
│ [Browse services]  [Latest notices]   [Authentic Donsol photo]│
├──────────────────────────────────────────────────────────────┤
│ COMMON TASKS                                                  │
│ Business permits | Civil Registry | Local taxes              │
│ Citizen's Charter | Contact an office | Request/feedback      │
├──────────────────────────────────────────────────────────────┤
│ OFFICIAL NOTICES & ANNOUNCEMENTS       [View all notices]     │
│ Notice title · category · issuing office · date and time     │
│ Notice title · category · issuing office · date and time     │
├──────────────────────────────────────────────────────────────┤
│ ONLINE GOVERNMENT SERVICES                                     │
│ [Citizen’s Charter] [Approved municipal service destinations]│
├──────────────────────────────────────────────────────────────┤
│ FIND AN OFFICE                         [Office directory]     │
│ Department cards using verified names, contacts, and services │
├──────────────────────────────────────────────────────────────┤
│ TRANSPARENCY & PUBLIC INFORMATION                              │
│ Procurement · Budgets/reports · Ordinances · Open data/API    │
│ FOI or other statutory channels only where officially provided│
├──────────────────────────────────────────────────────────────┤
│ VISIT DONSOL                                                   │
│ Link to the current Tourism page; future shared-page pattern │
├──────────────────────────────────────────────────────────────┤
│ Was this page useful? [Yes] [No] [Report a barrier]           │
├──────────────────────────────────────────────────────────────┤
│ Verified contacts · office hours · location · official social │
│ Privacy · Accessibility · Sitemap · Site owner/contact        │
└──────────────────────────────────────────────────────────────┘
```

The alert strip is hidden when there is no active alert. Do not fill a quiet period with an expired announcement. Use real publication timestamps and the issuing office for formal notices.

## Navigation and page map

| Section | First-release pages or routes | Notes |
|---|---|---|
| Home | Main landing page | Services and notices first; visitors have a visible path too. |
| Government | About Donsol; mandate; organization; office/official directory; barangays | Publish only approved, current names and contact details. |
| Services | Service finder; Citizen’s Charter; business and investment; civil registry; local taxes/revenue; citizen requests and feedback | Each service points to its approved instructions and transaction system. The categories are proposed, not a claim that each process is already online. |
| Notices | e-Bulletin Board; announcements; advisories; public documents; procurement notices | Preserve timestamp, issuing office, attachment, and archive state. Confirm records/legal workflow before treating it as the official notice channel. |
| Transparency | Procurement; budget and reports; ordinances/resolutions; public data/API; applicable transparency resources | Link to authoritative records; do not duplicate files without an update owner. |
| Visit Donsol | Tourism landing page | Link to the existing page initially. Consider bringing it under the shared design after the Tourism office approves content and migration. |
| Contact | Municipal contact information; feedback route; accessibility reporting | Use verified contacts and DPO-approved handling for any personal data. |

Footer utility pages: Privacy Notice, Accessibility Statement, Terms of Use (if required/approved), and Sitemap.

## Homepage section details

### 1. Official identity and navigation

- Use the provided seal with the text “Municipality of Donsol, Sorsogon.” Keep the name readable even if details in the seal become small.
- The supplied seal image is a large, detailed square raster. Before production, request the LGU-approved transparent/vector master and confirm permitted use. Do not redraw or recolor it without approval.
- Keep the primary navigation short: **Government, Services, Notices, Transparency, Visit Donsol**. Put search in the header and keep it keyboard usable.
- On small screens, keep the seal/name, search, and menu easy to reach. Put the most common tasks before long informational content.

### 2. Search-first hero

- Headline: **Serbisyo at impormasyon para sa bawat Donsolano.**
- Supporting line: **Find municipal services, official notices, office contacts, and local updates in one place.**
- Search hint: **What do you need today?** Search should return services, notices, offices, FAQs, and documents, with clear result labels.
- Primary action: **Browse services**.
- Secondary action: **Latest notices**.
- Use one authentic, approved Donsol image. Prefer a local public place or service interaction; avoid stock imagery that implies an unverified service or facility.

### 3. Common tasks

Start with six high-demand tasks, then adjust them using resident feedback and actual usage. Good candidates are business permits, civil registry, local taxes, Citizen’s Charter, finding an office, and citizen requests/feedback. Use plain labels and short descriptions. Mark external destinations clearly; only show “Start online” when that service is truly available in the linked system.

### 4. Notices and news

Separate official public notices from general news. Notice cards should show the title, category, issuing office, date and time posted, any relevant deadline, and a readable attachment link. Archive expired items without deleting the official record. Add filters only once there is enough content to make them useful.

### 5. Service destinations

Link only to municipal service pages, documents, or systems that the Municipality has approved. This homepage does not link to the separate eLGU website. The Citizen’s Charter is linked directly to its document URL. Confirm the document version and any future service destinations with the responsible municipal office. Do not collect or transmit transaction data in a new form until its data flow, privacy review, security owner, and support path are approved.

### 6. Office directory and department pages

Each department page should use the same pattern:

- What the office does and whom it serves.
- Services with requirements, steps, fees, and processing times matching the current Citizen’s Charter.
- Verified office address, hours, phone/email, and official channels.
- Notices and approved forms or portals.
- FAQs and an accessibility/feedback route.
- Responsible content office and **Last reviewed** date.

Begin with only offices whose information is verified. Tourism can be the first department pattern once its office approves the shared structure and current content.

The public Donsol eLGU page currently lists `(056) 411-22-76` and `(056) 411-22-44` as municipal contact numbers. The preview includes them with a reminder to confirm before public launch. No office hours, department-specific contacts, or official directory entries were inferred.

### 7. Transparency and public information

Give direct paths to procurement notices and monitoring, budgets/reports, ordinances/resolutions, and public datasets/API. Link to official records. The website and e-Bulletin Board may be part of a legally significant publication process, so Records, Legal, Procurement, and the publishing office must approve timestamps, correction rules, archives, and who can publish before launch.

### 8. Feedback and help

Offer a low-friction way to rate a service, report an issue, or report an accessibility barrier. Keep the options distinct so a website issue does not get routed as a permit application. Have the Data Protection Officer approve the notice, fields, purpose, retention, access, and quarterly aggregate-reporting method. Never display individual feedback or personal data in the public summary.

## Visual and interaction direction

- **Style:** calm, civic, contemporary, and readable. Use a deep navy/blue and white base with a modest gold accent that can sit beside the seal. Treat this as a design proposal, not an official LGU color standard.
- **Imagery:** real Donsol locations and services, with captions/alt text where meaningful. Keep decorative images out of the way of service actions.
- **Accessibility:** target WCAG 2.2 AA as the engineering goal; the Philippine accessibility circular names WCAG 2.0. Use semantic headings, a skip link, keyboard-accessible menus, visible focus, strong contrast, descriptive link text, accessible documents/forms, and no autoplay.
- **Mobile and connectivity:** use a single-column service layout on phones, large tap areas, compressed images, simple pages, and no video background or motion-heavy effects. Keep important contact and notice text available without requiring a high-bandwidth asset.
- **Language:** plan for English and Filipino on priority service information. Add Bikol after the LGU can review and maintain accurate translations. Do not show a language switch that leads to untranslated pages.
- **Search:** return the most useful service/information result first, with its owning office and last-reviewed date. Do not add AI chat or a chatbot in the first release; a maintained directory and clear search will be easier to trust and support.

## Guidance mapped to design

The 2026 IRR of the E-Governance Act applies to LGUs. Sections 20–22 call for maintained, mobile-friendly, secure, accessible websites and e-Bulletin Boards; clear links to mandate/structure, FAQs, and relevant e-government services; an office directory; public-information API access; feedback with quarterly aggregate publication; procurement notices/monitoring; and website publication of public notices. The IRR also calls for supplemental DICT technical/cyber-hygiene standards for website modernization and e-Bulletin Boards within 90 days of its effectivity. [Supreme Court E-Library: IRR of RA 12254](https://elibrary.judiciary.gov.ph/thebookshelf//showdocs/2/101634)

The Philippine Web Accessibility Policy circular expressly includes LGUs and adopts WCAG 2.0. W3C recommends use of WCAG 2.2; this blueprint therefore proposes WCAG 2.2 AA as a forward-looking build target, not as a claim that the local circular itself mandates version 2.2. [NCDA/DICT MC 2017-004](https://ncda.gov.ph/memorandum-circular-no-2017-004-prescribing-the-philippine-web-accessibility-policy-and-adopting-for-this-purpose-iso-iec-405002012-information-technology-w3c-web-content-accessibility-gu/) · [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/)

As of the research date, a public search did not locate a separate DICT supplemental website-modernization/cyber-hygiene issuance or a published LGDSS. That is a verification gap, not evidence that no issuance exists. Before selecting production hosting, CMS/template, or integrations, ask the LGU ICT owner and DICT Regional Office V for the current requirements and record their answer. The visual/content blueprint can proceed independently of that hosting decision.

## Delivery sequence

1. **Content and governance:** appoint approvers; confirm current services, contacts, official social links, Citizen’s Charter, notices workflow, and link destinations.
2. **Main portal:** build the approved homepage plus Government, Services, Notices, Transparency, Contact, privacy, and accessibility paths using verified content.
3. **Departments:** use the common department template, starting with one department and then rolling it out with named content owners.
4. **Integrations:** add APIs, feedback routing, and additional online transactions only after DICT/ICT, Records/Legal, and DPO review of the approach.

## Decisions to confirm before production launch

- Review the implemented preview and confirm any changes to the approved homepage structure.
- Confirm English and Filipino as first-release languages, with Bikol phased in after review.
- Identify who approves content for the mayor’s office, notices, services, directory, and emergencies.
- Supply or approve the current office/service facts, Citizen’s Charter source, procurement/transparency links, and official social links.
- Have the LGU ICT owner confirm hosting, CMS/GWHS/eGovWeb, and integration requirements with DICT.
- Have the Records/Legal office approve the e-Bulletin publication and correction/archive workflow; have the DPO approve feedback/data handling.
- Confirm whether the supplied seal is approved for this site and whether a better master file is available.

## References

- [Supreme Court E-Library: IRR of the E-Governance Act (RA 12254)](https://elibrary.judiciary.gov.ph/thebookshelf//showdocs/2/101634)
- [NCDA/DICT Memorandum Circular 2017-004 — Philippine Web Accessibility Policy](https://ncda.gov.ph/memorandum-circular-no-2017-004-prescribing-the-philippine-web-accessibility-policy-and-adopting-for-this-purpose-iso-iec-405002012-information-technology-w3c-web-content-accessibility-gu/)
- [W3C: Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
- [Supreme Court E-Library: ICT MC 2015-001 on Government Web Hosting](https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/10/70583)
- [Donsol Tourism page](https://www.donsol.gov.ph/Tourism.html)
- [Donsol Citizen’s Charter PDF](https://drive.google.com/file/d/1dAea08Aquertye532bOaUv92dInwsY8B/view?usp=sharing) — linked directly by the preview; verify that this remains the approved current edition.
- [Donsol eLGU information page](https://elgu-donsol-sorsogon-news.e.gov.ph/home) — research context only; not linked from the main portal per user direction.
