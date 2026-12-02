# Test Report

**Date:** 2 December 2026  
**Scope:** Static homepage structure, local file references, and browser preview.

## Automated checks

Run:

~~~powershell
python -m unittest discover -s tests -v
~~~

Results are recorded below after execution. The structural tests are not a formal WCAG, security, legal, performance, or compatibility audit.

- Python unittest suite: 10 tests passed.
- JavaScript syntax check with Node: passed.

## Browser review

Reviewed the local preview in the desktop in-app browser at approximately 1250 × 700 CSS pixels.

- Confirmed the supplied municipal seal and hall photo render in the header and homepage hero.
- Scrolled through the services, notices, office directory, transparency, accessibility, and footer sections. The fixed navigation stayed visible and its active section indicator changed while scrolling.
- Confirmed the notices section clearly states that no official notices are included in the preview.
- Confirmed the local preview server returns HTTP 200 and opened the page in Microsoft Edge at `http://localhost:8765/`.
- Confirmed the Public datasets/API row is gone from the homepage.
- Confirmed the official Tourism page loads visually in the restricted, non-interactive preview frame; its direct link remains available below. The page did not send a frame-blocking response header during this check.
- After search was removed, confirmed the desktop hero has no search box or header search shortcut, while the service and tourism buttons remain visible.

Not reviewed yet: narrow/mobile rendering and menu interaction, reduced-motion behavior in a browser with that setting enabled, keyboard-only and screen-reader use, color contrast measurements, external destination behavior, cross-browser rendering, performance, and a formal WCAG audit. Static inspection indicates responsive breakpoints and reduced-motion styles exist, but that does not replace those checks.

## Limits

Search has since been removed until verified content is available. The prior checks do not certify accessibility, legal compliance, security, content accuracy, or production readiness; no automated tests were rerun after removing search.
