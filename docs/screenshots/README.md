# Live website images for the README

Captured on **19 December 2026 (UTC)** directly from **https://saggart-citywest-together.socialfabricsoftware.com/**. The former GitHub Pages URL redirected to this custom domain during the initial capture run. The final set was refreshed directly at the custom domain. These images show the public deployment on the capture date; they are not screenshots of a local preview or a claim about a particular repository revision.

| Image | Live page | Viewport | Interface state |
| --- | --- | --- | --- |
| [home-community.png](home-community.png) | [/](https://saggart-citywest-together.socialfabricsoftware.com/) | 1264 × 1322 | Homepage hero, three primary actions and community section; “Celebrating Samhain together” photo selected |
| [home-desktop.png](home-desktop.png) | [/](https://saggart-citywest-together.socialfabricsoftware.com/) | 1440 × 1000 | Illustrated welcome and primary actions |
| [home-mobile.png](home-mobile.png) | [/](https://saggart-citywest-together.socialfabricsoftware.com/) | 390 × 844 | Compact header and stacked main actions |
| [explore-desktop.png](explore-desktop.png) | [learn.html](https://saggart-citywest-together.socialfabricsoftware.com/learn.html) | 1440 × 1000 | Topic navigation and learning cards |
| [history-viewer.png](history-viewer.png) | [learn.html#heritage](https://saggart-citywest-together.socialfabricsoftware.com/learn.html#heritage) | 1440 × 1000 | Historic mill full-photograph viewer open |
| [supports-desktop.png](supports-desktop.png) | [citywest-supports.html](https://saggart-citywest-together.socialfabricsoftware.com/citywest-supports.html) | 1440 × 1000 | Task buttons and beginning of the support directory |
| [quiz-feedback.png](quiz-feedback.png) | [quiz.html](https://saggart-citywest-together.socialfabricsoftware.com/quiz.html) | 1440 × 1000 | First answer chosen; feedback, source and next action visible |
| [facts-desktop.png](facts-desktop.png) | [facts.html](https://saggart-citywest-together.socialfabricsoftware.com/facts.html) | 1440 × 1000 | Migration resource cards and reading actions |
| [community-desktop.png](community-desktop.png) | [/](https://saggart-citywest-together.socialfabricsoftware.com/) | 1440 × 1000 | Council-chamber photograph selected in the community carousel |

[Capture script](capture.mjs) · [Machine-readable capture record](captures.json)

The taller `home-community.png` was captured at **13:39:12 UTC** on the same day. It selects carousel slide 6 (“Celebrating Samhain together”) through the normal thumbnail control, then returns to the top of the page. It includes the full navigation, welcome illustration, primary links, community heading, Get involved action and the photograph of two Samhain-costumed participants in the hall. It is a direct viewport capture of the current desktop layout, without raster cropping, content edits, font changes or stylesheet overrides. A native 843 × 881 check switched the live site to its compact, stacked layout, so the 1264 × 1322 viewport preserves the requested desktop composition. Typography and line wrapping follow the current live stylesheet rather than reproducing pixels from the supplied image. Per-image timestamps in the capture record identify later additions; the top-level timestamp describes the original batch.

The script uses Playwright and system Chromium, device scale factor 1, English (Ireland) and reduced motion. It follows public redirects, waits for fonts and visible images, rejects optional features through the site's own controls, and captures the rendered viewport without editing the interface or image content. Browser chrome is not included. The quiz is a real randomized run, so refreshing may show a different question and feedback. The optional Instagram player is never loaded.

To refresh in the Codex Cloud environment used for these captures:

```bash
node docs/screenshots/capture.mjs
```

To refresh only the taller homepage image matching the supplied composition:

```bash
node docs/screenshots/capture.mjs --home-community
```

The script imports the installed Playwright module from `/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs` and uses `/usr/bin/chromium`. On another computer, adjust these two paths to its Playwright installation and browser. Network access to the live site is required. Review every refreshed image before committing it and update capture dates to match the run.

Screenshot dates do not advance the separate source-review dates in learning content. Photographs, illustrations, logos and third-party media visible within these images retain their existing credits and rights; reproducing the interface does not grant additional reuse rights.
