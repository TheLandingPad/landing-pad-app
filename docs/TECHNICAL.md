# Technical specification · Festival companion

**Technical specification v0.3 · 12 December 2026**

The [product requirements](PRD.md) define release scope. Keep the [interactive mockups](../design/index.html) as standalone design fixtures.

## Crew build 0.1

The [local build](../README.md#run-the-app) uses React, TypeScript, hash routes and Vite. It shares styles, artwork and twelve profile drafts with the design gallery. The app omits the anonymous dose example, keeps all pair assessments unknown and uses two local historical SVGs without location access.

The [worker](../app/sw.ts) saves the static build as one batch with per-file SHA-256 checks. A digest of the inventory identifies the cache. The controlling worker verifies the saved bytes on launch and resume. [Chrome tests](../tests/offline.test.mjs) exercise offline reopen and repair. The manifest and app icons live in `public/`. Serve the build at the origin root.

The npm override limits the `glob` upgrade to Workbox’s build-time file scanner. Revisit it when Workbox updates its dependency. Run `npm audit` and `npm test` after scanner changes to check the dependency tree and compare the saved inventory with the build output.

The [temporary crew preview](../README.md#update-the-crew-preview) uses manual Cloudflare Pages Direct Upload and is publicly accessible. Git pushes do not trigger deployments.

The following sections describe the production target. The reviewed content exporter, event expiry, location features, update prompt, download removal, production hosting and device trials remain open.

## Architecture

Publish a single static, installable PWA from a crew-owned HTTPS origin. Compile reviewed content, event configuration, map and credits into one versioned release. Run search, interaction lookup and location calculations locally. This keeps all five journeys usable with no network after setup and keeps queries out of server logs.

| Layer | Recommendation | Reason |
| --- | --- | --- |
| Toolchain | Active Node.js LTS, npm lockfile, TypeScript strict mode, Vite | Reproducible clean installs and small hashed static bundles. Pin supported versions at implementation. |
| UI | React, React Router with hash routes, [shared CSS](../design/components.css) using [tokens](../design/tokens.css), Lucide | Share components and focus handling. Serve all routes from one cached document. Route names describe screens only. |
| Content | Reviewed JSON, Zod strict schemas, build-time Node scripts | One source for types, validation, credits and static indexes. Render structured text through React. |
| Search | In-memory array of normalised aliases and classes, Map keyed by sorted pair IDs | The initial twelve profiles fit a simple filter. Never write searches to history, storage or URLs. |
| Offline | vite-plugin-pwa with Workbox injectManifest, Cache Storage and a custom service worker | Verify every saved file, guard activation and keep an explicit inventory. [Plugin guide](https://vite-pwa-org.netlify.app/guide/inject-manifest.html) |
| Maps | Local georeferenced WebP with accessible HTML controls, SVG overlay, d3-zoom for pan and zoom, @turf/distance and @turf/bearing | Avoid tile servers and external APIs. Support touch, keyboard and text directions. |
| Tests | Vitest, Testing Library, Playwright with axe-core, manual phone trials | Cover content gates, offline upgrades, accessibility, permissions and actual sensor behaviour. |
| Distribution | GitHub Actions, Cloudflare Pages Direct Upload | Publish one verified release over HTTPS. Devices download it while connected and serve the saved files locally when offline. |

Use a project GitHub organisation, named maintainers, protected release branches, independent review and a restricted deploy credential. Aim for ≤250 KiB compressed initial JS and ≤5 MiB complete offline payload. Measure both in CI. Optimise map resolution against field readability. Explicitly configure Workbox’s per-file limit and check the generated manifest for omissions.

## Proposed production layout

~~~text
app/                       React routes, components and worker
public/                    web manifest and app icons
content/original/          crew-authored records
content/licensed/          permitted adaptations with individual terms
content/research/          publishable evidence and provenance registry
events/<event>/<edition>/  authorised map, control points, services and dates
scripts/                   validation, attribution and export
dist/                      generated public files only
~~~

Keep private correspondence and reviewer contact details outside Git. The current design gallery stays outside the production build. Resolve approval metadata from protected review records. Prevent arbitrary files from being copied into the public directory.

## Substance and combination data

Use [PsychonautWiki](https://psychonautwiki.org/wiki/Main_Page) and [dose.wiki](https://dose.wiki/) as the primary sources for both profiles and combination research. Start with field-by-field curation. Keep source access in editorial work so the installed app can read a complete edition without sending lookups to either site.

1. **Record coverage.** For every substance and priority pair, log both lookups by canonical ID, source, URL, revision or retrieval date, section and outcome (eligible, missing, excluded or unresolved). Record the reason for gaps without copying excluded material. Trace shared upstream references so duplicate claims count once.
2. **Select fields before intake.** Accept only reviewed selections with documented origin. Exclude full-page imports, mixed snapshots and dose.wiki’s TripSit-derived interactions object. Treat mixed PsychonautWiki interaction sections as unresolved until each claim has independent provenance. Record the source-specific terms under the [rights policy](../CONTENT-LICENSES.md#research-and-reuse-rules). [dose.wiki reuse matrix](https://dose.wiki/docs/license) · [PsychonautWiki example](https://psychonautwiki.org/wiki/MDMA#Dangerous_interactions)
3. **Normalise and reconcile.** Map aliases to one ID. Keep the original unit, route, formulation, range boundaries and duration phase alongside normalised values. Hold conflicting fields for review. For a pair, require explicit evidence about that combination. If neither wiki yields an eligible claim, record the gap and consult primary clinical or toxicology sources. Never infer a rating from two individual profiles.
4. **Publish approved selections.** Require independent corroboration for safety claims. Bind evidence, adaptation terms and review to the revision hash. A source refresh creates a draft and a field diff for re-review. Keep the last approved edition active until its replacement passes validation or it expires. Emit the offline credits and source registry with the edition.

## Content contract

Use immutable, lower-case IDs and ISO dates. Give event editions start and expiry instants with explicit AWST offsets. Validate all references and reject unknown fields. Proposed types below describe the minimum join keys.

~~~ts
type Claim = { id: string; text: string; sourceIds: string[] }
type Review = {
  status: 'draft' | 'approved' | 'withdrawn'
  reviewerId: string
  role: 'editor' | 'clinical' | 'event' | 'rights'
  reviewedAt: string
  expiresAt: string
  revisionHash: string
}
type Source = {
  id: string
  provider: 'psychonautwiki' | 'dose.wiki' | 'other'
  section: string
  upstreamSourceIds: string[]
  title: string
  author: string
  url: string
  revision: string
  retrievedAt: string
  derivation: 'independent' | 'adapted' | 'original'
  terms: string
  rightsReference: string
  credit: string
  changes: string
  lineage: 'verified-clear' | 'unresolved' | 'excluded'
  checkedBy: string
}
type Assessment = {
  pair: [string, string]
  evidence: 'insufficient' | 'assessed'
  severity: string | null
  confidence: string
  concern: Claim
  limitations: Claim[]
  reviews: Review[]
}
~~~

- **Profiles** contain canonical name, aliases, category, short effects summary, main risk and exactly three harm reduction tips. Render category and effects first, then the route tables, risk, tips and sources. Bind each statement and numeric record to a claim and source IDs.
- **Dose and duration** records are grouped by formulation and route. Require units and an explicit point, bounded interval or open end. Reject reversed bounds, inconsistent units and missing evidence. Store times in minutes and the reported total independently. Render one pair of semantic tables per route within Substances, with route labels in captions and row headers for categories and phases. Omit unapproved ranges and exclude the anonymous design fixture from exports.
- **Assessments** use two different published IDs sorted lexically and joined with a delimiter forbidden in IDs. Enforce uniqueness, a controlled reviewer-approved vocabulary and null severity for insufficient evidence. A missing key renders a separate no-record state.
- **Support, help and aftercare** use ordered claims and verified contact records with channel, area, hours and verification date. **Events** reference map hash, usage rights, surveyed controls, service coordinates, fixed or variable status, text directions and validity. Apply the same revision and review envelope to all records.
- **Approval** binds to the digest of canonical content, referenced sources and assets, excluding signatures themselves. Any edit invalidates sign-off. Require independent editorial and rights checks plus clinical review for safety claims and event review for escalation, services and map. Require real sign-offs in the protected review log. A status string alone cannot authorise release.

Build from an explicit release list. Resolve its entire dependency graph. Fail on unapproved, expired, withdrawn, changed or dangling references, empty claim sources, duplicate aliases, unknown terms or incomplete credits. Follow [intake rules](../CONTENT-LICENSES.md) before files enter the repository. Use field allowlists and negative fixtures for indirect or renamed TripSit inputs. Human review must establish origin even when a scanner finds nothing.

Emit versioned content, local indexes, credits HTML, attribution JSON and an inventory of URLs, byte sizes and SHA-256 hashes. Include event edition, review dates and release ID. Reject leaked drafts or sample map paths in the final archive. Test every pair in both orders, with missing and insufficient-evidence fixtures.

## Offline lifecycle

1. Serve the shell, manifest, 192 and 512 px icons, maskable variant and local fonts over HTTPS. Set manifest id, start URL and scope to the stable root with standalone display. Register the worker at the root. [Service worker requirements](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
2. Precache the entire P0 inventory during install, including every split chunk, font, both map views and their directions, lists, contacts and licences. Generate the inventory before injecting it into the worker to avoid self-hashing. Use release-specific keys. Fail install on missing entries, mismatched hashes or HTML returned for an asset.
3. Show **Saving**, **Ready offline** or **Save incomplete · Retry**. Verify active controller version and all expected cache entries through a worker message before claiming readiness. Repeat on cold launch and resume. Show the saved review date even when disconnected. Home-screen installation and browser network hints provide no proof of a complete save.
4. Serve navigations from the active shell and hashed assets from its cache. When connected, check for worker updates on open and explicit retry. Stage the full next edition separately. Offer reload when ready, avoid interrupting help and wait for old clients to close before cleanup. Retain the working edition if installation fails. Recheck readiness in a newly installed standalone window.
5. Check event validity locally on open, resume and expiry. Suppress expired directions and show the edition and in-person fallback. Expose a remove-download action clearing app-owned caches and registration. Explain that clearing site storage or browser eviction may require downloading again.

## Location and privacy

Request a single browser fix only after **Use my location**. Use a timeout and check timestamp, reported horizontal accuracy and event bounds. Start testing with a 15 s timeout, 60 s maximum fix age and 50 m accuracy ceiling. Tune in field trials. When uncertainty covers the destination, show the uncertainty and landmark text instead of a precise bearing. Drop coordinates on leaving the view. [Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

Fit surveyed WGS84 controls to the authorised image in local projected coordinates at build time. Use at least three non-collinear controls and independent check points. Record residual errors and disable the user marker if the fit fails field checks. Store positions as image fractions to scale on resize. For a schematic map, use manually verified service pins and text only. Offer compass alignment through a separate gesture if supported. Fall back to north-up and a cardinal bearing.

Bundle scripts, fonts and icons locally. Limit CSP to self for default, connection, worker, font and image sources. Forbid objects, framing and base URL changes. Set Referrer-Policy to no-referrer and Permissions-Policy to allow self geolocation and disable camera and microphone. Test the deployed policy. Disable optional analytics, minimise hosting logs and document provider processing and actual retention before launch. Keep sensitive state out of logs, crash reports, caches, QR codes and share links.

## Hosting and distribution

### Public release

1. Confirm domain and publisher. Use one durable address such as https://app.example.org/ (illustrative). Configure a [Pages custom domain](https://developers.cloudflare.com/pages/configuration/custom-domains/), validate TLS and redirect alternative public addresses to it. Keep festival releases separate from the crew preview and require release approval.
2. In CI run a clean install, type checks, editorial validation, tests, production build and offline browser tests against the output. Archive the exact artefact with checksum, commit and approvals. Deploy only that directory through [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/). Recheck headers and service worker scope on the public origin.
3. Put [static headers](https://developers.cloudflare.com/pages/configuration/headers/) in the output. Revalidate HTML, manifest and worker with Cache-Control no-cache. Cache content-hashed assets as immutable for a year. Verify real responses for missing assets. Keep the same origin and worker URL across editions.
4. Print the canonical URL next to a high-contrast QR code. Include help and a physical map. Share at workshops and on Landing Pad socials before travel. Test scanning from printed stock. Suggested instructions follow.

> Open the link while connected. Wait for “Ready offline”. On iPhone, open in Safari and use Share → Add to Home Screen. On Android, use Chrome’s Install app or Add to Home screen option. Reopen from the icon while connected and check the saved edition. Switch to flight mode with Wi-Fi off and open the map before you leave.

Confirm exact menus on supported devices. Provide ordinary browser access when installation is unavailable. [Installation guidance](https://web.dev/learn/pwa/installation)

**Follow-up** · Explore first-time setup on a device with no internet access and no saved copy.

## Release matrix

| Test | Pass condition |
| --- | --- |
| iPhone Safari and Android Chrome, browser and installed | Record OS/browser versions. Cold launch in flight mode with Wi-Fi off. Test all five journeys, including the link from Support a friend to Find Landing Pad, map and services, aftercare tips, help, credits, search and fonts. No external requests needed. |
| Interrupted save, low storage, eviction and upgrade with two tabs | No false-ready label, no mixed releases. Retry succeeds and verified prior edition remains usable during failed upgrades. |
| GPS allowed, denied, timeout, inaccurate, compass unavailable | Text fallback always present. Compare pins and bearings at surveyed landmarks. Confirm no coordinates leave the device. |
| Content and expiry | Reversed pairs agree. Removed or stale content, broken citations and prohibited fields fail validation. Simulate event expiry offline. |
| Source provenance | Test eligible fields, two references to one upstream work, incompatible units, conflicting ranges, mixed origins and missing pair evidence. Block ineligible fields and confirm that credits survive offline. |
| Accessibility and stress | VoiceOver, TalkBack, keyboard, 200% text, 320 px reflow, daylight and night checks. Run the five-person tasks in the PRD. |
| Distribution | Scan the printed QR code on a fresh device while online. Verify the public URL and wait for **Ready offline**. Close the app, disconnect and reopen the saved edition. Rehearse a withdrawal. |

For corrections the duty publisher withdraws the affected record, escalates to reviewers and issues a new release ID. For hosting faults use a [known-good deployment](https://developers.cloudflare.com/pages/configuration/rollbacks/) only after rechecking its content and dates. Reconnect a phone with a saved edition and verify that it receives the update. Announce critical changes through staff, signage and social channels. Disconnected copies cannot be recalled remotely.
