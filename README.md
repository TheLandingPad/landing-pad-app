# The Landing Pad

A free festival companion for people looking for peer support, harm reduction information and directions to help. Blazing Swan is the proposed first event.

**First release.** Visitors will open the public website before the festival and wait for **Ready offline**. The saved guide, search and map will then work without internet. First-time setup without internet is a follow-up.

**Crew review · December 2026.** This repository contains the product brief, technical plan and an interactive design prototype. Find Landing Pad includes two locally bundled views of the 2026 layout for design review. Event authorisation, clinical sign-off and the production PWA are pending. [Blazing Swan event map](https://blazingswan.com.au/event-map)

[![Home, peer support and wayfinding mockups](design/mockups.png)](design/index.html)

## Try the prototype

Open [design/index.html](design/index.html) locally in a browser. Fonts, icons and artwork are bundled. On macOS, run this from the repository root.

~~~sh
open design/index.html
~~~

On a wide screen, use each phone independently. On a narrow screen, start from Home. Open **Support a friend** and tap **The Landing Pad** to see camp directions and nearby services. Open **Aftercare** for practical tips and signs to watch for. Search for “Valium” under Substances or choose two entries under Interactions to see how missing information appears. The moon switches to night colours. The circular arrow resets the screens.

In **Find Landing Pad**, select **Wider map** to see the [music camps and landmarks](design/wider-map.png). Switch to **Close-up** for the Swan Street junction, Rangers and Medics.

Choose **Design system** to inspect the type, palette and reusable patterns. The prototype simulates location denial, uses sample content and leaves calls inactive. Offline installation and real event navigation are specified for the production build.

Open **Substances** to see the [example profile](design/substance-profile.png). Use the selector to search by name or alias. Each named draft includes a category, effects, a main risk, three harm reduction tips and research links. Only the anonymous example displays the unverified figures from the design reference.

## Project documents

| Document | What to review |
| --- | --- |
| [Product requirements v0.3](docs/PRD.md) | Five journeys, launch scope, acceptance criteria and decisions for the crew |
| [Technical specification](docs/TECHNICAL.md) | Recommended stack, content validation, public hosting, QR distribution and offline updates |
| [Design system](design/README.md) | Logo, type, colour roles, UI patterns and accessibility |
| [Content and asset rights](CONTENT-LICENSES.md) | Third-party notices, evidence requirements and reuse restrictions |

## Contributing

Start with a specific task from the PRD. For UI changes, include a narrow-screen example and check day and night modes. For substance and combination research start with [PsychonautWiki](https://psychonautwiki.org/wiki/Main_Page) and [dose.wiki](https://dose.wiki/). Provide the claim, source revision, rights and provenance for review. Exclude all TripSit material, including indirect derivatives. Keep real incident details and personal information out of issues and fixtures.

The proposed first build is a React and TypeScript PWA with local search, static reviewed content and a versioned offline map. The first field milestone is to reopen the complete guide in flight mode on iPhone and Android.

## Licence

Original software uses the [MIT licence](LICENSE), selected from the draft’s two options for crew ratification. Editorial material, branding, event assets, fonts and icons have [separate terms](CONTENT-LICENSES.md).
