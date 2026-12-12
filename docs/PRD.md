# The Landing Pad · Festival companion

**Product requirements v0.2 · 12 December 2026 · Crew discussion draft**

Refines the 23 November v0.1 proposal. The publisher, event authorisation and reviewing team are open decisions.

At a festival, a person supporting a distressed friend should be able to open their phone, find immediate help and read a few calm prompts even when mobile data drops out. The same pocket guide should help them find the camp, understand uncertainty about substances, and find support after going home.

Landing Pad is a harm reduction and peer support theme camp. Blazing Swan is the first proposed event. Rangers and Medics remain the people to involve for onsite escalation. Publishing this guide requires their input and the responsible organisation’s approval.

## Release decision

Publish a free mobile web app at one public HTTPS address. The first download and updates require internet access. Once the device shows **Ready offline**, all six journeys must work without a network. Give volunteers and attendees the same reviewed material. Keep each journey one tap from home, with **Get help now** always in reach.

| Moment | Task | Observable success |
| --- | --- | --- |
| Before leaving | Follow a social link or scan a printed code | Visitor saves the guide and reopens the map in flight mode |
| At camp | Look up a profile during a workshop | Volunteer can point to its review date and sources |
| Away from camp | Help a friend, then find people who can help | Visitor finds escalation immediately and can use directions with location denied |
| Checking a combination | Understand the limits of the evidence | Visitor can explain why a missing assessment gives no assurance |
| Back home | Find an appropriate service | Visitor can read the area served, hours, contact method and verification date offline |

Measure these tasks through observed sessions with consent. Collect task outcomes and usability issues only. Keep substance choices, health details and locations out of notes and telemetry.

## Required journeys · P0

### 1. Support a friend and Get help now

Show the urgent path above the first scroll, ahead of explanatory text. Use short prompts around presence, listening without judgement, consent, reducing stimulation and bringing in help. Let the person choose what feels comfortable. Keep the first action visible at 320 × 568 CSS pixels at default text size.

The help screen must show how to reach Rangers and Medics in person, what to do when a call cannot connect and when to seek emergency assistance. In Australia, display **000** for emergencies alongside a clearly labelled dialler action. The user initiates the call. The app cannot dispatch help, transmit location or confirm a response. Obtain event medical and safety approval for all escalation language and indicators. [Australian emergency calls](https://www.acma.gov.au/emergency-calls) · [WHO psychological first aid reference](https://iris.who.int/bitstream/handle/10665/44615/9789241548205_eng.pdf#page=29)

**Pass when** a bystander can reach urgent instructions from every screen in one action with the network disabled. The first screenful of support includes a practical prompt and escalation.

### 2. Find Landing Pad

Open directly on the approved camp pin with written directions from a recognisable landmark, road names and a Ranger fallback. Show the event and year. Offer an explicit location button. With permission, show the fix accuracy, approximate straight-line distance and cardinal bearing. Only use a heading arrow when reliable. With stale or poor accuracy, missing compass, denial or timeout, leave the map and text usable and explain what changed.

**Pass when** someone can locate the camp without a permission prompt. Check actual bearings and landmarks in the field. Never imply a safe walking route.

### 3. Festival map and services

Use the same authorised offline map for camp, Rangers, medical services, water, toilets and agreed services. Include an accessible list with landmark descriptions, hours and fixed or variable status. Selecting a service focuses its map entry. Distinguish scheduled hours from live availability. Hide outdated directions and pins outside the approved validity window. Keep general support and aftercare accessible.

**Pass when** map, list and help agree on the same event edition, every pin has event sign-off and all services can be found without reading the image.

### 4. Substances

Start the research queue with alcohol, cannabis, cocaine, dexamphetamine, DMT, GHB, ketamine, LSD, MDMA, mushrooms (psilocybin), oxycodone and diazepam (Valium). Confirm names, aliases and group boundaries with reviewers. Ship the approved subset. Search names and aliases locally, browse by class and offer a clear empty state.

Lead with class, main concern and three short harm reduction points. Put onset, total duration, uncertainty, sources and review date in expandable detail. The draft’s route-specific dose ranges require an explicit crew decision, evidence, units, context and qualified review before inclusion. Leave those fields unpublished pending that decision. Exclude personalised recommendations and calculators.

**Pass when** search, browsing, detail and citations work offline, aliases resolve to one record and every displayed claim has a reviewed source trail.

### 5. Interactions

Choose two distinct entries from the published set. A+B and B+A resolve identically. Let people change either choice or clear both. Keep choices in memory for the current screen only.

| State | Required presentation |
| --- | --- |
| No published assessment | “No reviewed information for this pair.” Explain that risk remains unknown. Show help. Omit ratings. |
| Reviewed, evidence insufficient | State the uncertainty, what was reviewed, date and sources. Omit a severity rating. |
| Reviewed concern | Lead with the main concern. Show severity, evidence confidence, limitations and citations separately. |

“High concern” and “Caution” are proposals for review. Address individual variation, unknown contents and potency. Avoid reassuring colour codes, permission to combine, treatment advice and extrapolation from similar pairs. Build the dataset independently from primary and clinical sources. Exclude all direct and indirect TripSit material at acquisition, including interaction fields embedded in otherwise eligible sources.

**Pass when** every selectable pair in both orders shows the correct state, duplicate selection is prevented and a missing record cannot inherit the previous result. For twelve profiles, test all 66 unique pairs. Full research coverage is optional. Publish an initial crew-approved set of assessments before enabling the public explorer.

### 6. Aftercare

Use plain language that acknowledges difficult experiences may continue after a festival. Include a short description, geographic coverage, hours, phone number in text, website where available, last verification date and a route to urgent help. Label actions that need phone service or internet access.

Start the verification queue with Lifeline, Beyond Blue, WA’s Mental Health Emergency Response Line and Rurallink. The earlier draft grouped Peel with all regional WA. Record Perth and Peel separately and check regional and remote hours against Rurallink. Confirm the appropriate service for the event location. [WA Health MHERL](https://emhs.health.wa.gov.au/Hospitals-and-Services/Mental-Health-Alcohol-and-Other-Drugs/Inpatient-and-Other-Services/MHERL) · [Rurallink](https://emhs.health.wa.gov.au/Hospitals-and-Services/Mental-Health-Alcohol-and-Other-Drugs/Inpatient-and-Other-Services/Rurallink)

**Pass when** a named editor has manually verified every published contact before the event and a visitor can read the details offline. Never suggest that crew monitor requests through the app.

## Shared requirements

- **Readability.** Target WCAG 2.2 AA. Use text with icons, high contrast in day and night modes, large controls, visible focus, scalable text and reduced motion. Check screen readers, glare and low light. Keep primary destinations within two taps of home. [Design patterns](../design/README.md)
- **Offline confidence.** Distinguish network status, saved edition and installation. Show progress, retry and the current review date. With Wi-Fi and mobile data disabled, cold launch and open every P0 journey, including map, credits and privacy. If storage is lost, offer a fresh download when reachable. [Technical specification](TECHNICAL.md)
- **Distribution.** Share the public link on social channels and printed QR codes at pre-event workshops. Ask visitors to save the guide and test it in flight mode before leaving. Mark camp QR codes “Internet required for first download” and provide a printed map and help instructions.
- **Privacy.** No accounts, saved lookups, analytics SDKs, chat, incident reporting, tracking or health questionnaires. Process location on device on request. Explain hosting logs, retention, permissions, source access and security contacts in plain language.
- **Boundaries.** Exclude diagnosis, symptom triage, clinical chatbots, procurement, transactions, live alerts and responder coordination. Volunteers use the same reviewed edition as attendees.

## Editorial ownership

1. A curator writes claims and attaches specific evidence, rights and derivation records. An independent checker verifies provenance and resolves conflicts. Follow the [content policy](../CONTENT-LICENSES.md).
2. A qualified subject reviewer signs the exact revision of each safety-critical record. Event leads confirm map, dates and service details. Rangers and Medics sign off escalation. AI may assist drafting and organisation. Approval belongs to named humans.
3. A release owner validates the export, checks the offline build, records the decision and publishes credits plus a corrections contact. Block unknown rights, prohibited derivation and unapproved revisions.
4. Before each event and after material evidence changes, review affected records again. Withdraw errors, issue a corrected edition and communicate through camp and event channels. Offline devices can retain earlier copies.

## Delivery and gates

| Stage | Required evidence to proceed |
| --- | --- |
| Crew mandate | Name publisher, responsible organisation, domain and repository custodians, content leads, medical reviewers, release owner and backup. Confirm relationship with Blazing Swan Incorporated, permission for brand and map use, volunteer scope, WA legal review and insurance position before publication. |
| Prototype | At least five prospective users, including attendees and volunteers, attempt help and wayfinding unaided. Record completion, hesitation and incorrect interpretations. Fix and retest any missed escalation, misleading location or false assurance. |
| Editorial review | Agree launch subset, priority pairs, dose-field decision and terminology. Approve all shipped revisions, licences, contacts, credits, privacy notice and corrections path. |
| Field validation | Pass the [device and release matrix](TECHNICAL.md#release-matrix). Verify a fresh online download followed by an offline cold launch on iPhone and Android. Resolve every safety-critical failure before release. |
| Festival release | Named publisher authorises the exact build. Verify live QR destination, printed fallback, support handover and withdrawal procedure. Record next review date. |

Open crew questions include public name and domain, who can authorise publication, which attendees can test, language needs and whether to maintain a year-round edition. Make endorsement, affiliation, review and insurance claims only with documented authority.

**Follow-up** · Explore first-time setup for visitors who arrive without internet access or a saved copy.

**Later** · P1 candidates are human-reviewed translations, reusable event packs and Capacitor packaging if installation research warrants it. P2 volunteer tools need a separate brief covering access, training, governance and privacy.
