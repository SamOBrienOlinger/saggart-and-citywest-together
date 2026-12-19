<p align="center"><img src="assets/images/pride-logo.jpg" alt="Saggart and Citywest Together community logo" width="88"></p>

# Saggart & Citywest Together

**Discover the area. Find local support. Be part of the community.**

A welcoming guide to Saggart and Citywest, County Dublin, for newcomers and established residents. Explore local stories, find services, check the evidence behind claims and test what you have learned—all through a shared, easy-to-browse interface.

**[Visit the live website →](https://saggart-citywest-together.socialfabricsoftware.com/)**

[Explore the area](https://saggart-citywest-together.socialfabricsoftware.com/learn.html) · [Find support](https://saggart-citywest-together.socialfabricsoftware.com/citywest-supports.html) · [Try the quiz](https://saggart-citywest-together.socialfabricsoftware.com/quiz.html) · [Development](#development-and-project-notes)

<p align="center">
  <a href="https://saggart-citywest-together.socialfabricsoftware.com/">
    <picture>
      <source media="(max-width: 600px)" srcset="docs/screenshots/home-mobile.png">
      <img src="docs/screenshots/home-desktop.png" width="960" alt="Live homepage with an illustrated landscape, Our area Our story Together heading and prominent links to explore, services and facts">
    </picture>
  </a>
</p>

The homepage pairs a familiar local landscape with three clear starting points: **Explore the area**, **Find local services** and **Check the facts**. Large pill-shaped links and a consistent teal, gold and coral palette make the next step visible.

<sub>All screenshots below were captured from the live website on 19 December 2026. Select the feature screenshots below to view them at full size. [Capture details and refresh script](docs/screenshots/README.md).</sub>

## Start with a topic that matters to you

[<img src="docs/screenshots/explore-desktop.png" alt="Explore page with nine icon-labelled topic buttons above sourced cards about Saggart and Citywest" width="960">](docs/screenshots/explore-desktop.png)

**[Explore the area →](https://saggart-citywest-together.socialfabricsoftware.com/learn.html)** brings history, population, nature, health and local contacts into one place. Icon-labelled topic buttons take you straight to the relevant section. Short cards separate each idea, with source links beside the information they support.

You can follow a local story, look up a practical contact or move between topics without working through the page from beginning to end.

## Find support by the task you need to do

[<img src="docs/screenshots/supports-desktop.png" alt="Citywest support directory with Find English classes, Get help with work, Understand your rights and Find local help buttons above clearly grouped organisations and descriptions" width="960">](docs/screenshots/supports-desktop.png)

**[Citywest IPAS supports →](https://saggart-citywest-together.socialfabricsoftware.com/citywest-supports.html)** starts with everyday tasks: find English classes, get help with work, understand your rights or find local help. The directory then puts three things together: **what you need**, **who can help** and **what that organisation offers**.

Named organisation buttons lead to the relevant provider. Acronyms are explained beside the links, and the directory becomes labelled entries on smaller screens. It is signposting; check providers for current eligibility, availability and advice.

## Learn something new with every answer

[<img src="docs/screenshots/quiz-feedback.png" alt="Quiz after an answer, showing question progress, score, labelled chosen and correct answers, an explanation, Read the source and Next question" width="960">](docs/screenshots/quiz-feedback.png)

**[Try the 10-question quiz →](https://saggart-citywest-together.socialfabricsoftware.com/quiz.html)** covers the area, local services, migration, human rights and community contributions. One question at a time keeps the task focused; a progress bar and running score show where you are.

After you choose an answer, the interface labels both your selection and the correct answer, explains the result and offers **Read the source** before **Next question**. Questions and answer choices shuffle for each attempt. You can play again without an account; saving a best score across visits is optional.

## Meet the community behind the information

[<img src="docs/screenshots/community-desktop.png" alt="Homepage community carousel showing a gathering in a council chamber, previous and next controls, image count, selected thumbnail and Get involved button" width="960">](docs/screenshots/community-desktop.png)

The homepage's photograph carousel puts community life alongside practical information. Browse with arrows, thumbnails or swipes, then select a photograph to see it in full. The visible image count and highlighted thumbnail help you keep your place.

**[Get involved →](https://saggart-citywest-together.socialfabricsoftware.com/contact.html#contact-details)** leads to direct email contact and a copyable address. The optional **A World of Rhythm** reel uses a local cover; Instagram loads only after you choose to load its player.

## Look closer at the area's history

[<img src="docs/screenshots/history-viewer.png" alt="Full-photograph viewer showing a historic Saggart mill with a title, description, photo attribution and prominent Close button" width="960">](docs/screenshots/history-viewer.png)

Inside **[History and heritage →](https://saggart-citywest-together.socialfabricsoftware.com/learn.html#heritage)**, photographs sit alongside local stories, captions and original source links. **View full photograph** opens a spacious viewer with the image's description and credit. Closing it returns you to the gallery, so you can continue exploring from the same place.

## Check the evidence before sharing

[<img src="docs/screenshots/facts-desktop.png" alt="Facts page showing migration and racism resources arranged in cards with descriptions and actions to read their sources" width="960">](docs/screenshots/facts-desktop.png)

**[Facts →](https://saggart-citywest-together.socialfabricsoftware.com/facts.html)** groups migration resources, local CSO figures and guidance on misinformation into clear sections. Resource cards explain what each link can help you understand before you open it. Local figures retain their scope and source; expandable notes provide more context without crowding the first view.

## The same clear paths on a phone

<p align="center"><a href="docs/screenshots/home-mobile.png"><img src="docs/screenshots/home-mobile.png" alt="Live mobile homepage with compact menu, landscape illustration and three large stacked navigation buttons" width="280"></a></p>

The compact header keeps the community identity visible while moving navigation into a menu. The illustration, introduction and main actions stack into a single column, with large links that are easy to find and select.

The site also provides skip links, visible keyboard focus, reduced-motion handling and keyboard controls for image viewers. Static learning content remains readable without JavaScript; the quiz and other interactive features need it.

**Languages** offers Google-hosted translations after permission and language selection. Optional translation and saved quiz scores start off, and **Cookie settings** lets you change your choices.

These are implemented features, not independent accessibility certification. See the [accessibility page](https://saggart-citywest-together.socialfabricsoftware.com/accessibility.html), [privacy notice](https://saggart-citywest-together.socialfabricsoftware.com/privacy.html) and [testing notes](TESTING.md) for details and known limits.


## Development and project notes

The site serves static HTML, CSS, JavaScript and local imagery through GitHub Pages. It needs no production build or application server.

<details>
<summary><strong>Run the site locally</strong></summary>

With Git, Python 3 and a browser:

```bash
git clone https://github.com/SamOBrienOlinger/saggart-and-citywest-together.git
cd saggart-and-citywest-together
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [localhost:4173](http://localhost:4173). HTTP is needed for JavaScript modules and page links.

For automatic updates, use Node.js **20.19+ in the 20.x series, or 22.12+**, and npm:

```bash
npm ci
npm run dev -- --port 4173
```

Vite is a development dependency. `npm run serve` is another server option on port 4173; it obtains `http-server` through `npx`, so its first run needs internet access.

</details>

<details>
<summary><strong>Content, code and data diagrams</strong></summary>

| Path | Purpose |
| --- | --- |
| [Root HTML pages](index.html) | Static visitor-facing pages |
| [assets/css/](assets/css/) · [assets/js/](assets/js/) | Shared interface, responsive layouts and interactions |
| [assets/data/content.js](assets/data/content.js) | Learning cards and their source directory |
| [assets/data/history-photos.js](assets/data/history-photos.js) | Historic photographs, captions, sources and credits |
| [assets/data/questions.js](assets/data/questions.js) | Sourced quiz question bank |
| [assets/images/](assets/images/) | Illustrations, community photographs, logos and reel cover |
| [scripts/](scripts/) · [tests/](tests/) · [e2e/](e2e/) | Content generation, deployment support and automated checks |
| [docs/](docs/) | Diagrams and supporting review notes |

Edit learning cards or history-photo records, then regenerate the committed page:

```bash
node scripts/build-learning-page.mjs
npm test
```

The generated HTML keeps learning content available without JavaScript and readable by page translators. History lives within `learn.html#heritage`; old `gallery.html` and photograph links lead to the combined section and retain translation settings.

[![Learning sections contain sourced cards. Photographs retain their own source URLs.](docs/diagrams/local-learning-and-history-content.svg)](docs/diagrams/local-learning-and-history-content.svg)

Each quiz run selects ten approved questions without repeats and shuffles choices while retaining the correct answer. Best scores stay in memory for the page by default; persistence requires optional preference permission.

[![Quiz run, question, answer choices and correct-answer index data relationships.](docs/diagrams/local-knowledge-quiz-data.svg)](docs/diagrams/local-knowledge-quiz-data.svg)

</details>

<details>
<summary><strong>Checks and deployment</strong></summary>

| Command | Purpose and requirements |
| --- | --- |
| `npm test` | Node tests for quiz logic, source/content rules, page integrity, privacy and interface contracts; no dependency installation needed |
| `npm run test:browser` | Playwright desktop, mobile and tablet journeys; requires `npm ci` and the corresponding Playwright browser installations |
| `npm run test:safari` | Native Safari through Selenium; requires macOS, Safari WebDriver and a separately running test server |

Playwright starts its test server on port 4180 automatically. For native Safari, start `python3 scripts/serve-test-site.py` separately. Playwright WebKit profiles and native Safari are separate checks.

Review [TESTING.md](TESTING.md), [browser-testing notes](docs/browser-testing/README.md) and [design-qa.md](design-qa.md). Generate results from the revision being reviewed; historical reports describe earlier runs.

[GitHub Pages Actions](.github/workflows/pages.yml) runs `npm test` on pushes to `main`, configures deployment-specific URLs and publishes the static repository. The public site is now [saggart-citywest-together.socialfabricsoftware.com](https://saggart-citywest-together.socialfabricsoftware.com/); the former GitHub Pages project address redirects there. The workflow derives canonical links, the 404 base and translation fallbacks from the Pages-configured URL.

</details>

<details>
<summary><strong>Purpose and wider learning portfolio</strong></summary>

The site's focus is the combination of neighbourhood knowledge, practical support and community participation. Local history and civic information provide a shared starting point for newcomers and established residents; service links connect that learning with everyday needs. These are intended benefits, not measured outcomes.

[Integreat](https://integreat-app.de/en/) is a useful comparator for locally maintained newcomer information. This site's contribution is its specific Saggart and Citywest context, including local history and visible community life.

Within the wider Social Fabric Software portfolio, [Journeys to Ireland](https://journeystoireland.socialfabricsoftware.com/) explores migration and settlement, and [Stopped: Both Sides](https://stopped-both-sides.socialfabricsoftware.com/) explores public/Garda encounters. These are separate learning resources.

</details>

## Credits and reuse

Website development by Sam O'Brien-Olinger / Social Fabric Software for Saggart & Citywest Together.

Local and civic content draws on South Dublin County Council, the Placenames Database of Ireland, CSO Census 2022 and other named sources. The [About page source register](https://saggart-citywest-together.socialfabricsoftware.com/about.html#sources) records the references. Media credits include The Echo for linked community coverage, Citywest Business Campus for campus imagery, and P L Chadwick / Geograph Ireland for the Luas photograph under CC BY-SA 2.0. Historic photographs retain their individual sources and attribution limits, including the National Library of Ireland mill photograph shown above. The homepage includes community photographs and the optional [A World of Rhythm Instagram reel](https://www.instagram.com/reel/DgikzgUNnkd/).

Copyright belongs to the respective rights holders. [GitHub's Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service#5-license-grant-to-other-users) govern viewing and forking this public repository through GitHub. For other copying, adaptation, redistribution, rehosting or commercial reuse of original materials, obtain prior written permission unless an applicable licence or law permits it. Third-party materials retain their own licences and terms; acknowledgements do not grant additional rights.

Earlier design decisions, feature notes and acknowledgements remain in the [original project record](https://github.com/SamOBrienOlinger/saggart-and-citywest-together/blob/75a78455c6315b4a32c274f5c1f48c5341d8c6d9/README.md) and Git history.

[Report a problem or suggest an improvement](https://github.com/SamOBrienOlinger/saggart-and-citywest-together/issues) · [Back to top](#saggart--citywest-together)
