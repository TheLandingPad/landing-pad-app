# The Landing Pad

A free festival companion for people looking for peer support, harm reduction information and directions to help. Blazing Swan is the proposed first event.

**First release.** Visitors will open the public website before the festival and wait for **Ready offline**. The saved guide, search and map will then work without internet. First-time setup without internet is a follow-up.

**Crew build 0.1 · December 2026.** The installable app now covers all five journeys. It includes twelve draft profiles and two historical views of the [Blazing Swan 2026 map](https://blazingswan.com.au/event-map). Each profile shows PsychonautWiki dose and duration tables for its most common route. Interactions show TripSit’s rating for all 66 pairs. Current event directions, clinical review and publication approval are pending.

[![Home, peer support and wayfinding mockups](design/mockups.png)](design/index.html)

## Run the app

Use Node.js 24 and npm. From the repository root, build and serve a local copy.

~~~sh
npm ci
npm run build
npm run preview
~~~

Open the local URL Vite prints. Wait for **Ready offline**, switch the browser offline, then reopen the same URL and switch between both map views. Tap the saved status for installation instructions and **Save again**. The app’s emergency call link opens the phone dialler. Leave it untouched during testing.

Use `npm run dev` for live editing with offline saving disabled. Run `node scripts/psychonautwiki.mjs` and `node scripts/tripsit.mjs` to refetch the latest dose figures and combination ratings, or add `--pinned` to rebuild from the recorded revisions. Run `npm test` with Google Chrome installed to rebuild and exercise the saved guide in a fresh browser context. The test checks all five journeys offline, removes and corrupts a cached map, then verifies recovery.

## Update the crew preview

The temporary crew site is publicly accessible on Cloudflare Pages. A push to GitHub leaves the hosted copy unchanged. To refresh it, run `npm test` and upload the resulting `dist/` folder to the existing Pages project using [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/). If using a ZIP, place `index.html` at its root. Recheck offline access from the shared URL.

## Try the design prototype

Open [design/index.html](design/index.html) locally in a browser. Fonts, icons and artwork are bundled. On macOS, run this from the repository root.

~~~sh
open design/index.html
~~~

On a wide screen, use each phone independently. On a narrow screen, start from Home. Open **Support a friend** and tap **The Landing Pad** to see camp directions and nearby services. Open **Aftercare** for practical tips and signs to watch for. Search for “Valium” under Substances or choose two entries under Interactions to see how missing information appears. The moon switches to night colours. The circular arrow resets the screens.

In **Find Landing Pad**, select **Wider map** to see the [music camps and landmarks](design/wider-map.png). Switch to **Close-up** for the Swan Street junction, Rangers and Medics.

Choose **Design system** to inspect the type, palette and reusable patterns. The prototype simulates location denial, uses sample content and leaves calls inactive. The crew app shares the artwork and [component styles](design/components.css). It saves both maps offline and never requests your location.

Open **Substances** to see the [example profile](design/substance-profile.png). Use the selector to search by name or alias. Each named draft includes a category, effects, a main risk, up to five harm reduction tips and research links. Only the anonymous example displays the unverified figures from the design reference.

## Project documents

| Document | What to review |
| --- | --- |
| [Product requirements v0.3](docs/PRD.md) | Five journeys, launch scope, acceptance criteria and decisions for the crew |
| [Technical specification](docs/TECHNICAL.md) | Recommended stack, content validation, public hosting, QR distribution and offline updates |
| [Design system](design/README.md) | Logo, type, colour roles, UI patterns and accessibility |
| [Content and asset rights](CONTENT-LICENSES.md) | Third-party notices, evidence requirements and reuse restrictions |

## Contributing

Start with a specific task from the PRD. For UI changes, include a narrow-screen example and check day and night modes. Dose and duration figures come from [PsychonautWiki](https://psychonautwiki.org/wiki/Main_Page). Combination ratings come from [TripSit](https://github.com/TripSit/drugs), the same data [dose.wiki](https://dose.wiki/) uses. Provide the claim, source revision, rights and provenance for review. Keep real incident details and personal information out of issues and fixtures.

The first field milestone is to reopen the complete guide in flight mode on iPhone and Android, both installed and in the browser.

## Licence

Original software uses the [MIT licence](LICENSE), selected from the draft’s two options for crew ratification. Editorial material, branding, event assets, fonts, icons and third-party data have [separate terms](CONTENT-LICENSES.md). TripSit’s combination data is licensed for noncommercial use only, so builds that include it are noncommercial.
