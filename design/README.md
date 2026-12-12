# The Landing Pad · Design system

[Interactive preview](index.html) · [Screen overview](mockups.png) · [CSS tokens](tokens.css) · [Asset notices](../CONTENT-LICENSES.md)

## Identity

![The Landing Pad lotus and ripples](assets/lotus.svg)

The workshop guide opens with three petals above water. This [redrawn lotus](assets/lotus.svg) keeps the open strokes, two ripples and four-point stars. Pair it with **The Landing Pad** in Fraunces ExtraBold. The compact horizontal signature suits navigation. Stack the symbol above the name on a welcome screen.

Use the full mark at 48 CSS pixels wide or larger with a quarter of its height clear on every side. Keep its aspect ratio. Place olive on cream, or use the light treatment on dark olive. When the name is present, give the image empty alt text. When the logo stands alone, use “The Landing Pad”.

The guide’s striped edges become a [low horizon](assets/hills.svg) on home. Keep the landscape away from urgent guidance and dense reading. The [fictional map](assets/example-map.svg) demonstrates pin hierarchy. Replace it and every place name with an authorised event edition before field testing.

## Typography

The workshop uses Bogart, Glacial Indifference and a handwritten Holiday accent. The web pairing uses two locally served variable fonts with open licences. Fraunces keeps the rounded serif shapes. DM Sans gives instructions, numbers and controls a consistent voice. Reserve script lettering for existing print artwork.

| Role | Family and weight | Size / line height |
| --- | --- | --- |
| Wordmark and screen title | Fraunces 800, SOFT 95, optical size 40 | 32–37 px / 1.08 |
| Section title | Fraunces 750 | 21 px / 1.2 |
| Prompt or button | DM Sans 700 | 16–17 px / 1.25 |
| Instructions | DM Sans 400 | 16 px / 1.45 |
| Supporting metadata | DM Sans 400–700 | 14 px / 1.45 |

Use rem units, allow wrapping and support 200% text. The included Latin subsets support the English prototype. Check coverage before adding a language.

## Colour

The first seven swatches come from the workshop. Use semantic tokens for interface elements so the same component works at night.

| Token | Hex | Use |
| --- | --- | --- |
| Cream | #FFFFF9 | Day paper |
| Olive | #5C5F30 | Logo, headings and primary controls |
| Citron | #D6DD70 | Ribbon and night emphasis |
| Ochre | #8F7E18 | Hills and star accents |
| Gold | #FFC736 | Sun and highlights |
| Gum | #4B9960 | Landscape |
| Clay | #B46211 | Print accent |
| Ink | #32351E | Body text |
| Urgent | #973923 | Get help now and escalation heading |

At night use #20251B paper, #FFFCEB text, citron actions and #FFB399 urgent controls with dark labels. Use the paired foregrounds in [tokens.css](tokens.css). Reserve saturated yellow and green for artwork. Never encode risk with a reassuring colour. Aim for at least 4.5:1 text contrast and 3:1 for meaningful graphical boundaries. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Interaction patterns

- **Home.** Six labelled tiles in two columns, switching to one when type needs space. Put friend support and camp directions first. Use a 20 px gutter, 12 px gaps, 18 px corners and a minimum 48 px app target. The preview toolbar sits outside the app.
- **Urgent help.** Keep the solid terracotta action in its own bottom area, above the device safe inset. Keep body content scrollable to its final line. Use a light alert panel above the first practical peer prompt. Keep escalation visible with no disclosure step.
- **Peer prompts.** Lead with one verb, then one or two short sentences. Offer wording a friend can say aloud. Ask permission and give the other person time. Keep decoration still.
- **Search and pairs.** Use native labelled controls. Announce no matches and assessment changes politely. Prevent duplicate choices. Clear stale results immediately. A missing record must explicitly communicate uncertainty. Separate concern, confidence and evidence on reviewed cards.
- **Wayfinding.** Show the landmark and written fallback before permission. Use the lotus for camp, a distinct service symbol and a matching text list. Keep directions available after location denial. Label map edition and accuracy in production.
- **Saved state.** Show saving progress, incomplete with retry, or ready with edition. Retain the last valid edition through failed updates. Do not show a check mark until the worker verifies the files.
- **Navigation.** Use a visible focus outline and move focus to the new screen heading. Keep Home reachable. In production support browser Back, assistive technology, reduced motion and touch without hover.

## Reuse

Load tokens.css before component styles and keep its fonts folder beside it. Set data-theme="night" on the document root for the dark palette. The gallery uses [preview.css](preview.css) and [preview.js](preview.js) as working examples. Keep the gallery controls and sample content out of the production export.
