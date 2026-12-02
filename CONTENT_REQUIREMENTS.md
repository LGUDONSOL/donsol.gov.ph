# Content Verification Register

**Status:** Working register for the homepage, department pages, Municipal Officials roster, and Municipal Projects preview. Nothing marked pending should be treated as an approved municipal fact.

## Supplied assets

| Asset | Location | Status / handling |
|---|---|---|
| Municipal hall photograph | `assets/donsol-municipal-hall-home.jpg`, `assets/donsol-municipal-hall-home-small.jpg` | Responsive homepage copies of the supplied photo at 2400 × 1080 and 1200 × 540. The page adjusts brightness, contrast, and framing while preserving the photographed seal, flag, and signage. |
| Municipal Projects hall photograph | `assets/donsol-municipal-hall.webp` | Existing 2600 × 1170 copy of the supplied photo for the Projects page. |
| Municipal seal display copy | assets/municipal-seal.png | Supplied seal, 640 × 640 RGBA. Keep colors, proportions, and symbols intact. |
| Original seal | resources/seal.png | Retained as the supplied source asset. Request an LGU-approved vector/master for formal production branding and favicon work. |

## Editorial and service information

| Item | Current source / status | Before publication |
|---|---|---|
| “Welcome to Donsol” | Proposed homepage introduction | LGU communications review |
| “A connected community. A government that serves.” | Proposed editorial copy; not an official slogan | LGU communications approval |
| Business permits | BPLO draft summarizes the Municipality’s Citizen’s Charter, 2025 (1st Edition), pages 266–267 and 102 | Confirm the latest edition, forms, filing channels and schedules, fees, processing times, and the procedure for changes or closure |
| Civil Registry | Draft based on the Donsol Citizen’s Charter, 2025 (1st Edition), pages 46–69 | Confirm current case-specific requirements, fees, and processing times |
| Treasury | Draft based on the Charter, pages 99–102 and 105–106 | Confirm current assessments, discounts, deadlines, fees, payment channels, and filing procedures |
| Assessor | Draft based on the Charter, pages 30–37 | Confirm current forms, required copies, authorization, inspection steps, and fees |
| Agriculture | Draft links to Department of Agriculture RSBSA guidance and national fisheries registration guidance | Confirm Donsol’s enrollment processes, current programs, schedules, eligibility, and contacts |
| Mayor’s Office | Draft based on the Charter, pages 9–12, 20–21, and 24–25 | Confirm current forms, fees, correspondence process, scheduling, and contacts |
| Human Resources | Draft based on the Charter, pages 175–179 and 182–186, with links to the Civil Service Commission Job Portal and the CSC’s 2026 Personal Data Sheet | Confirm publication owner, vacancies, application channels, employee record procedures, and contacts |
| PESO | Draft based on the Charter, pages 268–275, with links to DOLE’s PhilJobNet resources | Confirm local intake, program availability, eligibility, filing instructions, and contacts |
| Citizen’s Charter | Existing direct document link retained from previous project research | Confirm URL access, version, date, and responsible office |
| Municipal office contact number and hours | Not shown as a number because available prior data was not verified by the Municipality | Obtain current verified main number, office hours, and location |
| Office and department directory | Eight draft pages for BPLO, Civil Registry, Treasury, Assessor, Agriculture, the Mayor’s Office, Human Resources, and PESO | Confirm names, service topics, locations, hours, contacts, and content owners with each office |
| Municipal Officials | The project owner confirmed the mayor, vice mayor, and eight elected councilors for 2025–2028. The directory cites the DILG Region V masterlist and COMELEC Donsol records. | Request approved portraits and confirm any ex officio members with the Sangguniang Bayan Secretariat |
| Department Heads | The [Municipal Officials page](officials.html#department-heads) lists the roles for the eight office guides. The draft uses the 2025 Citizen’s Charter and [Department of Agriculture Region V’s reference to the Donsol Municipal Agriculturist](https://bicol.da.gov.ph/sorsogon-farmers-finish-farmers-field-school-under-saad/). | Confirm exact role titles with the LGU, especially the BPLO role, which is marked as a draft title |
| Official notices / e-Bulletin Board | The homepage ticker, window, and inline list share dated public notice records. The sample tabs include the supplied [Proposed 2026 Schedule of Market Values](resources/smv.pdf). | Confirm the current SMV publication status and approve publisher roles, timestamps, corrections, expiry, archiving, and emergency procedures |
| Holiday greeting and Mayor’s welcome | The ticker uses a separate seasonal greeting. The welcome window uses a draft holiday message and AI edited portrait. | Confirm seasonal copy, timing, and portrait before publication |
| Municipal budgets | Links withheld pending confirmation | Confirm records owner and authoritative URLs |
| Sangguniang Bayan ordinances and resolutions | Transparency links to a section describing the certified copy procedure in Donsol’s 2025 Citizen’s Charter, page 241 | Confirm the public register source with the Secretariat and obtain approved copies or URLs |
| Municipal Projects | Six fictional examples on `projects.html` | Replace every sample with approved project records before public launch |
| Public datasets and API | Not implemented | Confirm non-personal data, schema, access, versioning, owner, and DICT requirements |
| Tourism | Link to existing Donsol Tourism page | Confirm continued ownership and link at production launch |
| Feedback | Disabled; no data is sent | DPO review of purpose, notice, fields, retention, access, aggregation, and support |

## Homepage announcements and Mayor’s welcome

The sample tabs under Public Announcements and Notices are separate from the dated publication records. The 21 preview images in `assets/smv-preview/` are rendered from `resources/smv.pdf`. If the sample PDF changes, regenerate the page images and update the page count in `index.html`.

Update the `public-announcements` JSON list in `index.html` with a confirmed notice. Use `status` of `published` only for approved public records. Each notice needs a stable `id`, a `title`, a plain text `summary`, an `issuer`, and full ISO `publishAt` and `expiresAt` timestamps. Include the offset, such as `+08:00`, in both timestamps. Use `priority` of `urgent` for an approved urgent advisory. Ordinary announcements can omit `priority`. Update the publication timestamp if a correction should be presented as a new notice.

The strip above the navigation scrolls routine headlines and the seasonal greeting. Visitors can pause the strip to read the full text. It starts paused for visitors who prefer reduced motion. An urgent notice takes priority and stays still, with a link to the full advisory.

The window prioritizes an urgent notice, then the most recent current publication. The inline list displays all current published notices. The site opens each featured notice and the draft welcome automatically at most once per browser tab session. The floating button near the top of the homepage reopens the window on demand with the current notice or the welcome message.

Edit the `data-seasonal-greeting` attribute on the homepage ticker to update or remove the seasonal message. It is separate from the `public-announcements` list. With no published notice, the window opens the Mayor’s holiday message. With an empty seasonal greeting and no published notices, the ticker stays hidden.

The homepage uses `assets/mayor-chuck-barong-draft-v2.jpg`, edited with the built-in image generation tool. The first Barong portrait is saved as `assets/mayor-chuck-barong-draft.jpg`. The DILG Region V [masterlist of local officials](https://region5.dilg.gov.ph/wp-content/uploads/2026/05/Masterlist-of-Local-Officials-2025-2028.pdf#page=33) identifies Chuck Lubiano as Donsol’s mayor.

<details>
<summary>Portrait editing prompts</summary>

> Image 1 is the sole edit target. Make a precise wardrobe edit for a draft municipal website welcome portrait. Replace only his white polo shirt and the text or logo printed on it with a formal ivory Barong Tagalog, traditional Filipino formal attire, with delicate tone-on-tone piña-style vertical embroidery down the placket, a modest structured collar, and long sleeves. The garment should fit naturally over the same torso and arm positions. Preserve the person’s exact identity, facial features and proportions, skin color and texture, smile, eyes, facial hair, the distinctive facial mark near the upper lip, hairstyle, head angle and overall expression. Keep the same clean white background, original head position and roomy square crop, even studio lighting, and photographic realism. Do not beautify or reshape the face, add accessories, add text, or add official marks. Final output is a square portrait; change the clothing only.

</details>

<details>
<summary>Subtle fit adjustment prompt</summary>

> Image 1 is the sole edit target, an existing draft portrait in an ivory Barong Tagalog. Change only the torso and sleeve silhouette, subtly: bring the sides of the waist and midsection in just a little, around five percent, and make the sleeves sit slightly closer to the arms, so the overall build suggests a person who plays recreational basketball on weekends. Keep natural proportions, the existing shoulder width and posture, and the garment's relaxed formal fit. Do not add visible muscles or exaggerate a V shape. Preserve the face exactly, including its shape, cheek fullness, smile, teeth, facial hair, distinctive facial mark, complexion, eyes, hairline, hairstyle, head angle, and expression. Keep the ivory fabric, embroidery pattern, collar, buttons, lighting, plain white background, camera angle and square composition unchanged. This is a precise, understated portrait retouch. Do not add any text, equipment, graphics, or accessories.

</details>

## Municipal project records

Assign a publishing owner and an update schedule. Use the responsible engineering or implementing office to verify the physical accomplishment, its reporting date, and its source. Use the Bids and Awards Committee to verify procurement stages and public notice links. Mark a project completed when its final inspection and acceptance are on record.

For each approved entry, capture the project name, scope, responsible office, verified location, stage, latest milestone, and update date. Add measured progress only when a verified figure is available. Link approved disclosure records and identify their source. Report financial values separately from physical accomplishment.

Use the approved schedule for planned start and projected completion dates. Label mobilization separately if physical work has yet to start. Use the implementing office’s records for actual start and actual completion dates, and retain the projected completion date so readers can compare it with the actual date.

Use an LGU cleared rendering captioned **Proposed design** for an active project. For a completed project, use a verified photo of the finished work and retain the proposed design in the project details when a comparison is available. The prototype uses AI generated images captioned **Illustrative concept**.

<details>
<summary>Concept image prompts</summary>

The built-in image generation tool used the following shared brief.

> Use case: stylized-concept. Create one landscape 16:9 concept rendering for a fictional finished municipal project in a tropical Philippine town, for a public website card. Render it like a clean municipal architectural visualization, with realistic materials, lightly illustrative finish, daylight, muted natural colors, calm documentary composition, and a legible centered subject that survives a shallow crop. Avoid an identifiable real location, official seals, branding, people close to camera, text, labels, borders, and watermarks. The project is finished in the image.

- [public-market](assets/project-concepts/public-market.jpg) — A modest open-sided public market with covered walkways, ventilated roof, organized rows of produce stalls and a broad pedestrian aisle. View from the public entrance at a slight angle so the shelter and stalls are visible.
- [farm-to-market-road](assets/project-concepts/farm-to-market-road.jpg) — A completed two-lane concrete farm access road with low roadside drains and green rice fields and coconut palms. The road leads toward low hills. Slightly elevated viewpoint, the road occupies the middle of the frame.
- [road-and-drainage](assets/project-concepts/road-and-drainage.jpg) — A finished paved town street with a continuous roadside drainage channel, concrete sidewalks, and simple low-rise homes in a tropical residential neighborhood. Slightly elevated three-quarter streetscape, show drainage and pavement clearly.
- [public-cemetery](assets/project-concepts/public-cemetery.jpg) — A respectfully rendered municipal cemetery improvement with clean, straight paved walkways, low simple memorials, unobtrusive pathway lights, shallow side drainage, and tropical landscaping. No readable inscriptions. Focus on the upgraded walkway in a calm wide view.
- [public-parks](assets/project-concepts/public-parks.jpg) — A finished small public park with paved walkways, shaded benches, planting beds, mature tropical shade trees, and an open lawn. Civic scale, approachable and practical, with the main pathway in the middle of the frame.
- [municipal-building](assets/project-concepts/municipal-building.jpg) — A repaired single-story municipal public building with a new simple metal roof, an accessible approach ramp with handrails, broad entrance and modest civic forecourt. Keep the building generic and center the entrance and ramp in a three-quarter view.

</details>

## Verified public destinations

- Existing Donsol Tourism page: https://www.donsol.gov.ph/Tourism.html
- Citizen’s Charter document: https://drive.google.com/file/d/1dAea08Aquertye532bOaUv92dInwsY8B/view?usp=sharing
- DILG Full Disclosure Policy Portal: https://fdpp.dilg.gov.ph/
- PhilGEPS: https://philgeps.gov.ph/

The portal URLs are external links, not a substitute for verified Donsol records. Confirm that destinations remain available and approved before production.
