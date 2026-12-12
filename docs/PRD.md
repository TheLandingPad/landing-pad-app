# The Landing Pad · Festival companion

**Product requirements v0.3 · 12 December 2026 · Crew discussion draft**

Refines the 23 November v0.1 proposal. The publisher, event authorisation and reviewing team are open decisions.

**Crew build 0.1** implements the five journeys and offline saving for [local testing](../README.md#run-the-app) and a [public crew preview](../README.md#update-the-crew-preview). It uses historical maps and draft profiles. Festival release still requires field trials and editorial approval.

At a festival, a person supporting a distressed friend should be able to open their phone, find immediate help and read a few calm prompts even when mobile data drops out. The same pocket guide should help them find the camp, understand uncertainty about substances, and find support after going home.

**Dual use.** The guide also serves people at home, at parties and at other events. On screens that cover both settings, say what to do **at Blazing Swan** and **anywhere else**, in that order and with those labels. At Blazing Swan, go to the Medics, or The Landing Pad for emotional support. Anywhere else, call 000. Aftercare covers the first few days after leaving Blazing Swan.

Landing Pad is a harm reduction and peer support theme camp. Blazing Swan is the first proposed event. Rangers and Medics remain the people to involve for onsite escalation. Publishing this guide requires their input and the responsible organisation’s approval.

## Release decision

Publish a free mobile web app at one public HTTPS address. The first download and updates require internet access. Once the device shows **Ready offline**, all five journeys must work without a network. Give volunteers and attendees the same reviewed material. Keep each journey one tap from home, with **Get help now** always in reach.

| Moment | Task | Observable success |
| --- | --- | --- |
| Before leaving | Follow a social link or scan a printed code | Visitor saves the guide and reopens the map in flight mode |
| At camp | Look up a profile during a workshop | Volunteer can point to its review date and sources |
| Away from camp | Help a friend, then find people who can help | Visitor finds escalation immediately and can use directions with location denied |
| Checking a combination | Understand the limits of the evidence | Visitor can explain why a missing assessment gives no assurance |
| Back home | Find an appropriate service | Visitor can read the area served, hours, contact method and verification date offline |

Measure these tasks through observed sessions with consent. Collect task outcomes and usability issues only. Keep substance choices, health details and locations out of notes and telemetry.

## Primary data sources

Use [PsychonautWiki](https://psychonautwiki.org/wiki/Main_Page) for dose and duration and [TripSit](https://github.com/TripSit/drugs) for combination ratings, as [dose.wiki](https://dose.wiki/) does. Track the specific page, revision, field and upstream origin. Verify safety claims independently with clinical, toxicology and Australian harm reduction references before publication.

| Content | Editorial decision |
| --- | --- |
| Substance profiles | Show dose and timing for each substance’s most common route only. Match formulation and units to that route. Refer disagreements to the reviewer. |
| Combinations | Show TripSit’s rating, its definition, TripSit’s notes and any cited sources. Say when TripSit rates a drug group rather than the named substance. Credit TripSit and show its licence with every rating. |
| Review and credits | Keep source terms with each field, credit adaptations offline and require sign-off on the exact revision. The prototype’s Australian-source drafts and anonymous example figures require separate evaluation before release. |

See the [rights register](../CONTENT-LICENSES.md#research-and-reuse-rules) and [TripSit’s licence](../content/TRIPSIT-LICENSE.md).

## Required journeys · P0

### 1. Support a friend and Get help now

Start directly with the Medics prompt. Keep the entire first prompt and **Get help now** visible at 320 × 568 CSS pixels at default text size. Use one icon per prompt. Link the final prompt directly to **Find Landing Pad**. Respect the person’s choices and consent throughout.

- Physical symptoms or safety concerns? At Blazing Swan, get the Medics. Anywhere else, call 000.
- Move somewhere quieter and less stimulating.
- Stay with someone you trust.
- Speak calmly and reassuringly.
- Avoid crowding, judging or overwhelming the person with questions.
- At Blazing Swan, ask The Landing Pad for support.

The help screen opens with two cards. **At Blazing Swan** sends people to the Medics, or to The Landing Pad if they are having a hard time, and links to the map. **Anywhere else** (home, parties and other events) shows a clearly labelled **Call 000** dialler action. Both actions must fit the first screen at 320 × 568. Below them, explain how to reach a Medic or Ranger without leaving the person and offer the Poisons Information Centre (13 11 26, 24 hours) for uncertain situations. The user initiates the call. The app cannot dispatch help, transmit location or confirm a response. Obtain event medical and safety approval for all escalation language and indicators. [Australian emergency calls](https://www.acma.gov.au/emergency-calls) · [WHO psychological first aid reference](https://iris.who.int/bitstream/handle/10665/44615/9789241548205_eng.pdf#page=29)

**Pass when** a bystander can reach urgent instructions from every screen in one action with the network disabled. The first screenful of support includes a practical prompt and escalation.

### 2. Find Landing Pad

The design prototype uses two simplified views of the [2026 Blazing Swan map](https://blazingswan.com.au/event-map). Treat this as a historical reference. Confirm the current layout, service locations, music camps and rights for each release.

Open directly on the approved camp pin with written directions from a recognisable landmark, road names and a Ranger fallback. Show the event and year. Offer an explicit location button. With permission, show the fix accuracy, approximate straight-line distance and cardinal bearing. Only use a heading arrow when reliable. With stale or poor accuracy, missing compass, denial or timeout, leave the map and text usable and explain what changed.

Keep both views on this screen. **Close-up** shows camp and nearby services. **Wider map** places camp relative to named music camps, major art and connecting streets. Keep the same orientation, camp marker and shared road names in both. Provide text directions for each view.

Use the same authorised offline edition for camp, Rangers, medical services, water, toilets and agreed services. Below the camp directions, include an accessible list with landmark descriptions, hours and fixed or variable status. Selecting a service focuses its map entry. Distinguish scheduled hours from live availability. Hide outdated directions and pins outside the approved validity window. Keep general support and aftercare accessible.

**Pass when** someone can locate camp and services from Home or Support a friend without a permission prompt or reading the image. A visitor starting at a music camp can switch from the wider map to the close-up offline and recognise the same junction. Maps, list and help must agree on the event edition. Check bearings and landmarks in the field and obtain sign-off for every pin. Never imply a safe walking route.

### 3. Substances

Start the research queue with alcohol, cannabis, cocaine, dexamphetamine, DMT, GHB, ketamine, LSD, MDMA, mushrooms (psilocybin), oxycodone and diazepam (Valium). Confirm names, aliases and group boundaries with reviewers. Ship the approved subset. Search names and aliases locally, browse by class and offer a clear empty state.

Selecting a substance updates the profile directly on the Substances page. Lead with its category and a short description of possible effects. Embed the **Dose** and **Duration** tables in the page, followed by the **Main risk**, up to five specific harm reduction tips, limitations, evidence and review date. Keep risk and tips visible even when numerical information is unavailable. Exclude personalised recommendations and calculators.

- **Dose** — Display the route of administration next to the heading. List each supported category beside its exact value or range and unit. For multiple routes, repeat the pair of tables with the route beside both headings.
- **Duration** — Put the reported total in the first row. Show onset, come up, peak, offset and after effects where supported. Label minutes or hours explicitly. Individual phases may overlap. Never derive a total by adding them.
- **Review** — Publish only values with evidence for the named substance, formulation and route, qualified sign-off and crew approval. When data is missing, say so. The unassigned example in the design preview is for layout review only.

**Pass when** search, browsing, detail and citations work offline, aliases resolve to one record and every displayed claim has a reviewed source trail. Visitors can read every route’s values on the same page. Switching profiles must clear previous ranges.

### 4. Interactions

Choose two distinct entries from the published set. A+B and B+A resolve identically. Let people change either choice or clear both. Keep choices in memory for the current screen only.

| State | Required presentation |
| --- | --- |
| No rating | “No information for this pair.” Explain that risk remains unknown. Omit ratings. |
| TripSit rating | Lead with TripSit’s status and its definition, then notes, drug-group mapping, sources and credit. Highlight Dangerous and Unsafe. |

For low-risk ratings, add that low risk is not the same as safe. Avoid reassuring colour codes, permission to combine and treatment advice. Follow the [primary data sources](#primary-data-sources) policy.

**Pass when** every selectable pair in both orders shows the correct state, duplicate selection is prevented and a missing record cannot inherit the previous result. For twelve profiles, test all 66 unique pairs. TripSit currently rates all 66.

### 5. Aftercare

Open with short, practical suggestions for the first few days after leaving Blazing Swan. Put the 000 guidance after the support contacts and before the sources. The following draft content needs clinical review before release.

| Topic | Draft guidance | Research reference |
| --- | --- | --- |
| Get urgent help | If someone has trouble breathing, has a seizure or is hard to wake, call 000 for an ambulance. | [Healthdirect · Drug overdose](https://www.healthdirect.gov.au/healthy-living/alcohol-and-drugs/drug-overdose) |
| Rest and connection | Make time for quiet rest and check in with someone you trust. Include an example of how to start a conversation. | [Alcohol and Drug Foundation · After partying](https://adf.org.au/insights/alcohol-drugs-partying/) |
| Food and water | Eat nourishing food and drink enough water. | [Eat for Health · Australian guide to healthy eating](https://www.eatforhealth.gov.au/guidelines/australian-guide-healthy-eating) |
| Fresh air | If you feel up to it, spend some time in nature. Sit in a garden or take a gentle walk somewhere green. | [Alcohol and Drug Foundation · After partying](https://adf.org.au/insights/alcohol-drugs-partying/) |
| Comedown | Avoid using alcohol or other recreational drugs to get through a comedown. | [Alcohol and Drug Foundation · Drug comedowns](https://adf.org.au/insights/drug-comedowns/) |
| Ongoing concerns | Encourage a GP conversation if low mood, anxiety or changes in sleep are worrying, worsening or affecting daily life. | [Healthdirect · Signs of mental health issues](https://www.healthdirect.gov.au/symptoms/signs-of-mental-health-issues) |

For each support service, include a short description, geographic coverage, hours, phone number in text, website where available and last verification date. Label actions that need phone service or internet access.

Crew build 0.1 lists Lifeline (13 11 14) and the National Alcohol and Other Drug Hotline (1800 250 015), both 24 hours and checked on 12 December 2026. Continue the verification queue with Beyond Blue, WA’s Mental Health Emergency Response Line and Rurallink. The earlier draft grouped Peel with all regional WA. Record Perth and Peel separately and check regional and remote hours against Rurallink. Confirm the appropriate service for the event location. [WA Health MHERL](https://emhs.health.wa.gov.au/Hospitals-and-Services/Mental-Health-Alcohol-and-Other-Drugs/Inpatient-and-Other-Services/MHERL) · [Rurallink](https://emhs.health.wa.gov.au/Hospitals-and-Services/Mental-Health-Alcohol-and-Other-Drugs/Inpatient-and-Other-Services/Rurallink)

**Pass when** a visitor can read tips, GP guidance and contacts offline and identify when to call 000. A named editor must manually verify every published contact before the event. Never suggest that crew monitor requests through the app.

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
| Editorial review | Agree launch subset, priority pairs, route-specific dose evidence and terminology. Approve all shipped revisions, licences, contacts, credits, privacy notice and corrections path. |
| Field validation | Pass the [device and release matrix](TECHNICAL.md#release-matrix). Verify a fresh online download followed by an offline cold launch on iPhone and Android. Resolve every safety-critical failure before release. |
| Festival release | Named publisher authorises the exact build. Verify live QR destination, printed fallback, support handover and withdrawal procedure. Record next review date. |

Open crew questions include public name and domain, who can authorise publication, which attendees can test, language needs and whether to maintain a year-round edition. Make endorsement, affiliation, review and insurance claims only with documented authority.

**Follow-up** · Explore first-time setup for visitors who arrive without internet access or a saved copy.

**Later** · P1 candidates are human-reviewed translations, reusable event packs and Capacitor packaging if installation research warrants it. P2 volunteer tools need a separate brief covering access, training, governance and privacy.
