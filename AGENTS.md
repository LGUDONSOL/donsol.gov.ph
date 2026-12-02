# Project working instructions

## Project scope

This repository currently contains a dependency-free static front-end preview. Treat it as a design and content prototype, not as an official information source or a production system.

## Editing

- Check the latest user instruction before changing code. The project owner prefers explicit confirmation before code edits unless the current request clearly authorizes the specific implementation.
- Preserve the municipal hall photo and seal as supplied. Do not redraw, recolor, or distort the seal.
- Do not add a link to the separate Donsol eLGU site. The main portal may link to the existing Donsol Tourism page and the direct Citizen’s Charter document.
- Do not invent officials, departments, phone numbers, operating hours, services, fees, advisories, budget values, or records. Mark information awaiting approval as a draft or omit it.
- Do not claim legal compliance, DICT approval, official status, or certification without evidence and authorization.
- Do not add authentication, forms that collect personal information, payments, uploads, or production integrations without an approved data flow, owner, and security/privacy review.
- Never change production DNS, hosting, or the live domain without explicit authorization from the authorized LGU owner.

## Implementation

- Keep the preview lightweight and mobile-first. Avoid adding dependencies until the production hosting and CMS requirements are confirmed.
- Use semantic HTML, explicit focus states, descriptive labels, and reduced-motion handling.
- Keep external links secure with rel=\"noopener noreferrer\" when opening a new tab.
- Keep content verification and compliance status current in the project documentation.
- Run the dependency-free structural checks with Python unittest when asked to verify or when a change affects markup, links, or metadata.
