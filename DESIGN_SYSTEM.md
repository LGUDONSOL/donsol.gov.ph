# Design System

**Status:** Proposed visual system for review; not an official municipal brand standard.

## Brand direction

Use a calm, institutional, citizen-first visual language. The municipal seal remains intact and keeps its proportions. The municipal hall photo provides local context. The main interface gives priority to services, official notices, offices, and transparency.

## Color tokens

| Token | Value | Use |
|---|---|---|
| Navy | #092B55 | Header, primary actions, institutional surfaces |
| Strong navy | #061D3C | Utility bar and footer |
| Blue | #174987 | Links and secondary actions |
| Teal | #007B83 | Interactive accents |
| Teal dark | #005D65 | Hover/focus accents |
| Aqua | #E9F6F6 | Supporting surfaces |
| Gold | #F6C445 | Seal-aligned highlight and focus accents |
| Ink | #172438 | Body text |
| Muted | #526174 | Supporting text |
| Surface | #F4F8FB | Neutral section background |
| White | #FFFFFF | Main surface |

Validate the final palette against WCAG contrast requirements during accessibility review. The palette is a design proposal and does not imply an adopted LGU brand guide.

## Typography and layout

- System sans-serif stack; no remote font dependency.
- Readable body size and clear heading hierarchy.
- Content width is capped at 1180px.
- Responsive container, grids, and navigation with breakpoints at 1080px, 820px, and 600px.
- Large, descriptive action labels and generous touch targets.

## Motion and interaction

- Sticky header compacts after scroll; current section is indicated in navigation.
- One-time, subtle reveal transitions and card hover feedback.
- Back-to-top control appears after scrolling.
- Respect prefers-reduced-motion and keep all content available if animation support is absent.
- Do not add autoplay, scroll hijacking, strong parallax, or motion-heavy hero effects.

## Images

- Header and footer use the supplied seal file with intact proportions.
- Hero uses the supplied municipal hall image as an eager, high-priority image with a dark overlay for text contrast.
- The seal source is retained under resources/; the display copy is assets/municipal-seal.png.
- Do not replace government identity assets with stock or generated imagery.
