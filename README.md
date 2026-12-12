# The Landing Pad

A free festival companion for people looking for peer support, harm reduction information and directions to help. Blazing Swan is the proposed first event.

**First release.** Visitors will open the public website before the festival and wait for **Ready offline**. The saved guide, search and map will then work without internet. First-time setup without internet is a follow-up.

**Crew review · December 2026.** This repository contains the product brief, technical plan and an interactive design prototype. The map is fictional and the example copy awaits review. Event authorisation, clinical sign-off and the production PWA are pending.

[![Home, peer support and wayfinding mockups](design/mockups.png)](design/index.html)

## Try the prototype

Open [design/index.html](design/index.html) locally in a browser. Fonts, icons and artwork are bundled. On macOS, run this from the repository root.

~~~sh
open design/index.html
~~~

On a wide screen, use each phone independently. On a narrow screen, start from Home. Try **Support a friend**, **Get help now** and **Find Landing Pad**. Search for “Valium” under Substances or choose two entries under Interactions to see how missing information appears. The moon switches to night colours. The circular arrow resets the screens.

Choose **Design system** to inspect the type, palette and reusable patterns. The prototype simulates location denial, uses sample content and leaves calls inactive. Offline installation and real event navigation are specified for the production build.

## Project documents

| Document | What to review |
| --- | --- |
| [Product requirements v0.2](docs/PRD.md) | Six journeys, launch scope, acceptance criteria and decisions for the crew |
| [Technical specification](docs/TECHNICAL.md) | Recommended stack, content validation, public hosting, QR distribution and offline updates |
| [Design system](design/README.md) | Logo, type, colour roles, UI patterns and accessibility |
| [Content and asset rights](CONTENT-LICENSES.md) | Third-party notices, evidence requirements and reuse restrictions |

## Contributing

Start with a specific task from the PRD. For UI changes, include a narrow-screen example and check day and night modes. For editorial proposals, provide the claim, source revision, rights and provenance for review. Exclude all TripSit material, including indirect derivatives. Keep real incident details and personal information out of issues and fixtures.

The proposed first build is a React and TypeScript PWA with local search, static reviewed content and a versioned offline map. The first field milestone is to reopen the complete guide in flight mode on iPhone and Android.

## Licence

Original software uses the [MIT licence](LICENSE), selected from the draft’s two options for crew ratification. Editorial material, branding, event assets, fonts and icons have [separate terms](CONTENT-LICENSES.md).
