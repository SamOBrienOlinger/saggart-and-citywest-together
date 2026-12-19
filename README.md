# Saggart & Citywest Together

A community information website for Saggart and Citywest, County Dublin. It brings local history, practical services, community activity and evidence about migration together to help residents learn about the area and take part in its life.

**Static HTML · CSS · JavaScript · GitHub Pages**

[Visit the website](https://samobrienolinger.github.io/saggart-and-citywest-together/) · [Explore the area](https://samobrienolinger.github.io/saggart-and-citywest-together/learn.html) · [Citywest IPAS supports](https://samobrienolinger.github.io/saggart-and-citywest-together/citywest-supports.html) · [Getting started](#getting-started) · [Repository guide](#repository-guide) · [Checks](#checks-and-review)

## Current screenshots

Screenshots captured on **19 December 2026** from a local preview of source revision [`ca18737`](https://github.com/SamOBrienOlinger/saggart-and-citywest-together/commit/ca187372238dd4e244eaf51503ecc09b250b381f), including the responsive homepage and support directory. Open an image for its full size. See [capture details](docs/screenshots/README.md).

[![Desktop homepage with the Saggart and Citywest illustration and community introduction](docs/screenshots/home-desktop.png)](docs/screenshots/home-desktop.png)

| Mobile homepage | Citywest IPAS supports |
| --- | --- |
| [![Mobile homepage showing the compact navigation and illustrated introduction](docs/screenshots/home-mobile.png)](docs/screenshots/home-mobile.png) | [![Desktop support directory with task links and organisations grouped by support area](docs/screenshots/supports-desktop.png)](docs/screenshots/supports-desktop.png) |

## What you can explore

| Page | What it provides |
| --- | --- |
| [Home](index.html) | The community introduction, a photograph and optional reel carousel, local-service links and routes into the site |
| [Explore the area](learn.html) | Local identity, population, history, nature, community, health, education and other practical resources, with source links |
| [History and heritage](learn.html#heritage) | Historic photographs, captions, credits and local stories within Explore the area; thumbnails, swipe navigation and a full-image viewer |
| [Citywest IPAS supports](citywest-supports.html) | Accommodation, education, volunteering, employment and rights signposting for people living at the Citywest centre |
| [Facts](facts.html) | Sourced migration and racism resources, local CSO figures and guidance on checking information |
| [Quiz](quiz.html) | Ten randomly selected questions with shuffled answers, feedback and sources, covering the area, services, rights and migration |
| [About](about.html) · [Contact](contact.html) | Community work, content-review approach, source register and direct email contact |
| [Accessibility](accessibility.html) · [Privacy](privacy.html) | Access features, known limits and choices about optional browser storage and external services |

The support directory is signposting, not a substitute for advice from the relevant organisation. Check linked providers for current eligibility, availability and contact details. The contact page opens the visitor's email service and offers a copyable address; it does not submit an embedded form.

## Purpose and educational contribution

> Know the place, find support and take part.

The site's focus is the combination of neighbourhood knowledge, practical support and community participation. Local history and civic information provide a shared starting point for newcomers and established residents, while service links connect that learning with everyday needs.

[Integreat](https://integreat-app.de/en/), a locally maintained integration-information platform, is a useful comparator for newcomer information and service navigation. This site's contribution is its specific Saggart and Citywest context, including local history and visible community life. These are intended benefits; user testing and local content review are needed to establish outcomes.

Within the wider Social Fabric Software portfolio, [Journeys to Ireland](https://journeystoireland.socialfabricsoftware.com/) explores migration and settlement, and [Stopped: Both Sides](https://stopped-both-sides.socialfabricsoftware.com/) explores public/Garda encounters. These are separate learning resources.

## Getting started

The published site needs no application server or build step. Serve the repository over HTTP so JavaScript modules, assets and page links resolve correctly.

With Git, Python 3 and a browser:

```bash
git clone https://github.com/SamOBrienOlinger/saggart-and-citywest-together.git
cd saggart-and-citywest-together
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [localhost:4173](http://localhost:4173).

For development with automatic updates, use Node.js **20.19+ in the 20.x series, or 22.12+**, and npm:

```bash
npm ci
npm run dev -- --port 4173
```

Vite is a development dependency. `npm run serve` is another static-server option on port 4173; it uses `npx` to obtain `http-server`, so its first run needs internet access.

## Repository guide

| Path | Purpose |
| --- | --- |
| [index.html](index.html) and the other root HTML pages | Static pages served directly to visitors |
| [assets/css/](assets/css/) | Shared styles and page-specific responsive presentation |
| [assets/js/](assets/js/) | Navigation, translation, privacy controls, quiz and gallery interactions |
| [assets/data/content.js](assets/data/content.js) | Learning cards and their source directory |
| [assets/data/history-photos.js](assets/data/history-photos.js) | Historic photographs, captions and original source links |
| [assets/data/questions.js](assets/data/questions.js) | Sourced quiz question bank |
| [assets/images/](assets/images/) | Local illustrations, photographs, logos and reel cover |
| [scripts/](scripts/) | Learning-page generation, test server and deployment URL configuration |
| [tests/](tests/) · [e2e/](e2e/) | Node tests and browser journeys |
| [docs/](docs/) | Diagrams, review notes and supporting documentation |
| [.github/workflows/pages.yml](.github/workflows/pages.yml) | Test and deployment workflow |

### Updating learning content

Edit learning cards in `assets/data/content.js` and photograph records in `assets/data/history-photos.js`, then regenerate the committed learning page:

```bash
node scripts/build-learning-page.mjs
npm test
```

The generated HTML keeps learning content available without JavaScript and readable by page translators. The history gallery is part of `learn.html#heritage`; old `gallery.html` links, including photograph links, lead to the combined section and retain translation settings.

### Content and quiz data

Learning sections contain cards linked to the source directory. Historic photographs have their own captions, source URLs and credits.

[![Learning sections contain sourced cards. The gallery contains photographs with their own source URLs.](docs/diagrams/local-learning-and-history-content.svg)](docs/diagrams/local-learning-and-history-content.svg)

Each quiz run selects ten approved questions without repetition and shuffles their options while retaining the correct answer. Questions include an explanation and source. Best scores remain in memory for the current page by default; saving across visits requires the visitor's optional preference permission.

[![A quiz run draws from approved questions, each with answer options and a correct-answer index.](docs/diagrams/local-knowledge-quiz-data.svg)](docs/diagrams/local-knowledge-quiz-data.svg)

## Accessibility and privacy

The site includes skip links, visible focus, responsive navigation and reduced-motion handling. The history and community image viewers support keyboard controls and focus return. The support directory reflows into labelled entries on smaller screens. Static learning content and navigation remain available without JavaScript; interactive features such as the quiz need JavaScript. These features are not a claim of independent accessibility certification; see the [accessibility page](accessibility.html), [TESTING.md](TESTING.md) and [browser-testing notes](docs/browser-testing/README.md) for limitations and review guidance.

Optional quiz-score persistence and Google Translate are off until the visitor chooses. Cookie settings can change those permissions and clear saved quiz scores. Translation opens a Google-hosted copy only after permission and language selection; machine translation may contain errors. The homepage's Instagram reel uses a local cover and contacts Instagram only after the visitor chooses to load its player. Closing the viewer removes the player. Without JavaScript, the reel link opens the original Instagram post. Ordinary browsing and quiz play do not require these optional features. See the [privacy notice](privacy.html) for storage details and external-provider processing.

## Checks and review

| Command | Purpose and requirements |
| --- | --- |
| `npm test` | Run Node's built-in tests for quiz logic, source/content rules, page integrity, privacy and interface contracts; no dependency installation needed |
| `npm run test:browser` | Run configured Playwright desktop, mobile and tablet journeys; requires `npm ci` and the corresponding Playwright browser installations |
| `npm run test:safari` | Run native Safari checks through Selenium; requires macOS, Safari WebDriver and a separately running test server |

Playwright starts the test server on port 4180 automatically. For native Safari, start it separately with `python3 scripts/serve-test-site.py` before running the Safari command. Playwright's WebKit profiles and native Safari are separate checks.

For manual review, follow the main journeys, test keyboard navigation and narrow-screen layouts, inspect the browser console, and check external sources. Review the [testing checklist](TESTING.md) and [design notes](design-qa.md). Generate results from the revision being reviewed; historical reports describe earlier runs.

## Deployment

[GitHub Pages Actions](.github/workflows/pages.yml) runs `npm test` on pushes to `main`, configures deployment-specific URLs, then publishes the static repository. No Vite production build is required.

The workflow uses the Pages-configured base URL for canonical links, the 404 page and translation fallbacks. The source retains the existing GitHub Pages project URL. The planned custom address is `https://saggart-citywest-together.socialfabricsoftware.com/`; update public links after its Pages configuration, HTTPS and browser checks are complete.

## Credits and reuse

Website development by Sam O'Brien-Olinger / Social Fabric Software for Saggart & Citywest Together.

Local and civic content draws on South Dublin County Council, the Placenames Database of Ireland, CSO Census 2022 and other named sources. The [About page source register](about.html#sources) records the references. Media credits include The Echo for linked community coverage, Citywest Business Campus for campus imagery, and P L Chadwick / Geograph Ireland for the Luas photograph under CC BY-SA 2.0. Historic photographs retain their individual source links and attribution limits. The homepage includes community photographs and the optional [A World of Rhythm Instagram reel](https://www.instagram.com/reel/DgikzgUNnkd/).

Copyright belongs to the respective rights holders. [GitHub's Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#5-license-grant-to-other-users) govern viewing and forking this public repository through GitHub. For other copying, adaptation, redistribution, rehosting or commercial reuse of original materials, obtain prior written permission unless an applicable licence or law permits it. Third-party materials retain their own licences and terms; acknowledgements do not grant additional rights.

Earlier design decisions, feature notes and acknowledgements remain in the [original project record](https://github.com/SamOBrienOlinger/saggart-and-citywest-together/blob/75a78455c6315b4a32c274f5c1f48c5341d8c6d9/README.md) and Git history.

## Support

Maintained in [Sam O'Brien-Olinger's GitHub account](https://github.com/SamOBrienOlinger). [Open an issue](https://github.com/SamOBrienOlinger/saggart-and-citywest-together/issues) with the affected page or command, reproduction steps and expected behaviour.

[Back to top](#saggart--citywest-together)
