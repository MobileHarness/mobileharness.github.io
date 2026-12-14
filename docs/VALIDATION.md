# Initialization validation

Date: 2026-11-18

## Verified locally

- Initialized the empty directory as a Git repository on `main`.
- Configured `origin` as `git@github.com:devilyouwei/MobileHarness-site.git`; `git ls-remote` succeeded and returned no refs.
- Installed exact direct dependency versions and generated `package-lock.json` with Node.js 24.18.1 and npm 11.16.0.
- `npm run check`: zero errors, warnings or hints.
- `npm run build`: generated one static page in `dist/`.
- The production preview returned HTTP 200 for `/MobileHarness-site/` and `/MobileHarness-site/favicon.svg`.
- Generated HTML contains zero script tags. Public asset links respect the case-sensitive project base path.
- `npm run format:check`: passed after formatting.

## Dependency audit

`npm audit` reported 12 high-severity affected dependency entries, all tracing to the picomatch ReDoS advisory [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf). The registry reported picomatch 4.0.7 as the latest version; the advisory includes versions through 4.0.7. This remains unresolved. No forced downgrade or cross-major override was applied.

These dependencies are used by the build/development tooling; the initial deployed page contains static HTML/CSS/SVG and no browser JavaScript. This does not negate the tooling advisory. Recheck upstream releases before updating dependencies.

## Not verified

- Browser visual and responsive acceptance has not been performed. A preview-open request was queued in Codex; that is not visual verification.
- GitHub Actions and the public Pages URL have not been run or verified. No commit or push was performed, and GitHub repository settings were not changed.
- Real demo media, paper content and 3D interaction are outside initialization scope.

## Research showcase validation — 2026-11-18

Supersedes initialization-only descriptions above for the current website.

- Astro check: 11 files, zero errors/warnings/hints; production build generates seven routes.
- Swiper and Motion installed with exact versions. npm still reports 12 high-severity entries from the existing dependency advisory.
- Four MP4 animations total approximately 1.7 MB; all public media approximately 2.1 MB. Original GIFs are not published.
- In-app browser inspected at 390×844, 768×1024 and 1440×1000. Homepage has no horizontal document overflow at these widths. Phone light theme, desktop dark theme, tablet robotics layout and Cover Flow were visually inspected.
- Selecting Light and reloading preserved the theme. All observed images loaded.
- Homepage had one attached video source. Opening the video dialog left one source and one playing video. Escape closed the dialog and restored focus to its trigger. Robotics page initially had zero attached video sources.
- Next-slide control selected the next demo with one attached source. Native dialog provides focus containment and Escape handling.
- Remaining manual acceptance: physical Safari/device behavior, Save-Data and reduced-motion emulation, storage denial, network failure simulation, full network-request tracing and copy-permission failure. These are implemented paths, not claimed tested here.
- No public deployment, commit or push performed.

## Slogan and showcase refinement

- Homepage subtitle and software citation updated; alternate robotics slogan retained as an HTML comment.
- Browser verified initial second slide has both previous and next cards; stage computed border is 0px and background is transparent. Visually inspected the centered, unboxed media layout.
- Astro check and production build passed after changes.

## GitHub and theme icons

- Two Code links render the shared inline GitHub SVG.
- Browser click changed Dark to Light; button label changed to “Switch to dark theme”. Reload retained Light.
- Visually verified icon alignment and theme button. Astro type check and production build passed.

## First-screen spacing

Reduced hero and showcase spacing without changing heading or video sizes. In the 748px-high browser viewport the demo stage begins around 403px, leaving approximately 345px of media visible immediately. Visually verified the title, action row and both adjacent cards. Format check and production build passed.

## Robotics subtitle

Updated homepage eyebrow to “Perception · Cognition · Action” and subtitle to “A Smartphone-Driven Agent Harness for Robotics”; retained the mobile-harness alternative in source comments. Prettier and production build completed successfully.

## Compact project metadata

Removed the hero action row and its unused styles. Browser verified maintainer and Citation share one line, with two icons and no old action container. Type check and production build passed.

## Hero typography

Reduced homepage title and subtitle sizing and italicized the homepage subtitle. Prettier and production build passed. Category subtitle styling remains separate.

## Eyes favicon — 2026-11-19

Generated transparent 64×64 PNG and 16/32/48/64px ICO from the existing eyes PNG, preserving aspect ratio. Verified transparent corners. Shared layout uses project-base-aware icon links; removed the old SVG. Formatting and production build passed. Browser favicon caching and live publication have not been verified for this change.

## GitHub Pages root deployment — 2026-11-26

- Before the fix, the public homepage returned HTTP 200 but linked to CSS and JavaScript under `/MobileHarness-site/`. The sampled CSS and JavaScript returned HTTP 404 at those URLs, while the same CSS returned HTTP 200 at the domain root.
- `npm ci`, `npm run check`, `npm run format:check` and `npm run build` passed. Astro reported zero errors, warnings or hints.
- Checked the seven generated pages and 33 distinct internal URLs, including CSS, JavaScript, favicons and media. All resolved in the build output, and each page used the new domain in its canonical and Open Graph URLs.

## Animated homepage decorations — 2026-11-26

- Astro type checking, formatting and the static build passed. The build produced all seven pages and packaged all four original GIFs.
- In the browser at 1346 and 1088 CSS pixels, all four decorations had rotated bounds clear of the title text, with no horizontal overflow. The 1346-pixel preview displayed all four assets. At 390 pixels, the decorations were hidden and no GIF background styles applied.
- The compiled stylesheet keeps GIF backgrounds inside the wide-screen, reduced-motion-aware media query.

## Interactive paper

Checked the production build in desktop Chrome. All seven routes loaded. At 390, 768 and 1280 CSS pixels, the homepage fit the viewport horizontally and the primary action appeared in the first 800 pixels. No MP4 request occurred before activation. The NexArm video played, Escape restored focus to the lead figure, and the closed player released its source. The theme persisted across reload. The signal ran on intersection; reduced motion suppressed its animation and the dialog transition. With scripting disabled the poster linked directly to the MP4.

Hallmark's homepage URL render and shared stylesheet check reported zero failures. Two editorial exceptions were retained: the next section can appear at the desktop fold, and the short abstract opens into full prose on request. The hover enlargement indicates playable or linked imagery; the play label supplies its own explicit foreground and background. Physical Safari and public deployment were outside this local verification.

## Looping lead recording

Astro type checks, formatting and the seven-route production build passed. In Chrome the visible NexArm preview started automatically and restarted after reaching the end. The pause/resume button worked; opening the dialog suspended the preview and closing it resumed playback. Scrolling offscreen paused the preview, and loading with reduced motion left its video source unset.

## Animated capability tree

Compared the native Tree README inventory against the named Swift Action and State declarations: all 134 actions and 43 states matched. The diagram also includes five documented native-only functions, the System root, 14 apps and six nested nodes. Chrome verified 203 node marks, 202 edges, changing selections, highlighted ancestors, manual pause, reduced-motion startup, all 182 directory entries and no horizontal page overflow at 390px. Formatting, Astro diagnostics and the seven-route build passed.

## Luminous tree

Inspected the production figure in Chrome at 1180px and 390px. Both layouts rendered all 202 edges, active glow paths and the selected path names without page overflow. Verified that the sample changes automatically, pausing retains the sample and reduced-motion startup keeps the tree still. Adjusted the root and Speech child labels after reviewing the screenshots.

## Agent exchange and captions

Checked the built component in desktop and mobile Chrome at 1180px and 390px. Both showed the Agent exchange, cycling endpoint captions and all tree branches. Verified the former bottom readout was removed, pausing held the selection, reduced motion started still, and neither viewport had horizontal document overflow. Screenshots were reviewed for caption and packet placement.

## Reading and interaction motion

Astro diagnostics, formatting and the seven-page production build passed. In Chrome, all seven routes fit a 360px touch viewport without horizontal page overflow. At 1360px and 390px, checked the hero and demo index, followed the demos anchor and verified a single playing preview. Desktop hover and keyboard focus switched playback. Reduced motion stopped previews. Escape during and after opening the Robotics player restored focus and preserved scroll position after wheel input. The script-free homepage retained its three diagrams. These were browser checks without physical device testing.

## Capability Tree paths and Events

Compared the JSON snapshot with the local Swift declarations and checked the Vision and Speech bindings. The source includes Vision.Pose, Vision.Gaze and Vim.Files.replaceText beyond the overview diagram. Chrome rendered 31 visible Nodes including System, 177 Actions, 65 States and 37 Events. The rendered member paths matched the snapshot at 320, 390, 768 and 1440 pixels. Branch label bounds did not overlap. Checked reduced-motion startup, pause, Event pulse direction and caption bounds. The animation illustrates the source inventory independently of runtime permissions or installed services.

## Particle travel timing

On the production build in Chrome at 390px and 1440px, computed animation durations were 150 ms for both Agent packets and branch pulses. Branch pulses ran forward for calls and in reverse for Events. Event fade-out began at 1200 ms and the pause control suspended the active pulse.

## Core Technologies diagram viewer

Tested all three diagrams in the production build in Chrome at 320, 390, 740 and 1360 pixels, including a landscape viewport, dark mode and reduced motion. Checked versioned sources, initial fit, zoom to 600%, reset, mouse drag, Escape, backdrop and close button dismissal, scroll preservation and focus restoration. Chrome touch emulation verified horizontal panning, and a script-free click opened the SVG directly. No physical device test was run.
