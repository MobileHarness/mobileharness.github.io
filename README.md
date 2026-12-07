# MobileHarness website

A static Astro and TypeScript research showcase for paper readers, researchers and collaborators. The site presents the native app through project recordings, screenshots, design figures and a software citation.

## Local development

Use Node.js 24 (see `.nvmrc`). Run `npm ci`, then `npm run dev` and open the printed local URL. The homepage is served at the root.

- `npm run check` checks Astro and TypeScript.
- `npm run format:check` checks formatting. Use `npm run format` to apply it.
- `npm run build` generates seven static pages in `dist/`.
- `npm run preview` serves that production build locally.

## Structure and interactions

English page, section and demo headings use title case. Descriptive sentences and control labels use sentence case.

- `src/pages/index.astro` pairs the introduction with four animated robot forms. The left column includes FeedbackLoop.astro, a tilted elliptical orbit linking Perception, Cognition and Action. A particle passes each station in turn, synchronizing its label highlight with a scan ring, focus brackets or radial burst. Earth sits inside the orbit, using a cropped satellite composite credited to NASA’s Earth Observatory. [Blue Marble 2002](https://science.nasa.gov/resource/blue-marble-2002/) Two sparse dust layers drift behind it while fourteen fine strands bend together across the hero. Reduced motion shows the static channels, orbit and labels. The capability tree, capability index, system diagrams and software BibTeX follow. Core Technologies pairs three English explanations with the native README’s full-duplex timing, capability tree and multi-agent diagrams. Each diagram links to the full-size SVG and uses its adjacent section text for explanation. The citation can be selected directly if clipboard access fails.
- `CapabilityTree.astro` draws the Agent-callable portion of the Actions capability inventory from `src/capability-tree.json`. The snapshot mirrors the native Actions/Tree README and named Swift declarations. Refresh it manually when the native directory changes. The empty key owns System members. Each other key is a branch path such as `Editor.Files` with an existing parent. Add or remove member names in its `action`, `state` or `host` arrays; remove descendant keys when deleting their parent. Rebuilding regenerates the figure and sampling pool. The dark SVG figure routes the tree as PCB traces with horizontal runs, 45-degree bends and vertical segments for steep branches. Ordered pins fan out from chip-shaped junctions to plated terminal pads. Base traces and their animated currents share the same geometry. The layout arranges branches in a fan with fixed vertical slots for actions and wider gaps between app groups. Direct App junctions stagger horizontally according to nearby label widths, vertical gaps and room before their children. Longer outer branches fan toward the sides. The root and direct App junctions use larger markers and heavier labels, with thicker strokes on the main branches. The viewBox fits the inventory inside a responsive canvas whose height is independent of the node count. With at least three Apps, 40% of rounds sample two distinct Apps and 40% sample three. Each contributes one loaded branch and, when available, one direct Action. The remaining rounds illustrate a single branch. A word cloud around the Agent shows every direct State of the expanded branches, including the resident System root. Canonical paths distinguish same-named States; intermediate navigation headings alone expose no additional States. The figure illustrates a mount using the source inventory, without live runtime bindings or sampled values. A State-only branch animates a load and retains its path node. Host-only functions stay in the inventory. Randomly sampled Action paths grow in depth order with a turquoise halo, a traveling white highlight and an expanding ring at each selected endpoint; the loop pauses offscreen or in a hidden tab. The title and play/pause icon overlay opposite corners of the drawing surface. The component stages the Agent call, endpoint captions and result packet on the same clock. Captions are placed outside the branch envelope and staggered vertically when selected leaves are close together. The dark canvas spans the viewport width and dynamic viewport height, with a 30rem minimum (22rem on phones). It adds equal responsive space above and below the drawing, and centers the permanent diagram independently of caption width. Mouse dragging and arrow keys pan the whole drawing. Touch drags pan horizontally and vertical swipes scroll the page; Home restores its center.
- `src/pages/demos/[slug].astro` generates six capability collections from `src/content.ts`, which owns media descriptions, internal URL prefixes and the citation. Each collection links back to the index and to its peers.
- `src/components/DemoShowcase.astro` owns the lead figure. The rover, drone, arm and walking robot share a staggered composition alongside the introduction, whose summary links to the demos and project citation. Each animates independently. Reduced motion uses a still frame for each robot. Selecting the figure opens the Robotics demos. Category recordings load on demand.
- `src/styles/global.css` owns typography, color tokens, figure layouts and responsive behavior. Shared gutters align the header, body, tree controls and footer. The lead figure, technology diagrams and citation use a common two-column grid that stacks on small screens. Cool light pools and whitespace separate sections. Headings, images and demo cards ease into place as they first enter the viewport. Interactive images respond to hover and controls compress on press. Reduced motion disables these effects, smooth scrolling and category transitions. The dialog also observes this preference. Navigation and media links work without scripting.
- `src/layouts/BaseLayout.astro` owns metadata, canonical URLs, a skip link, the media dialog and pre-paint theme selection. The theme initially follows the system. The header switch persists a manual choice when local storage is available.
- `public/media/` contains project media from MobileHarness. The four silent H.264 recordings preserve the sequence and timing of their source GIFs. WebP files provide posters and screenshots. SVG figures retain their original white canvas. The favicon uses the eyes emblem. The build is independent of the adjacent application repository.

## Search and sharing

The static build publishes a permissive `robots.txt` and a `sitemap.xml` covering the homepage and every demo category. The public origin comes from the Astro site configuration. Each page includes a canonical URL, a description, a share image and JSON-LD in the initial HTML. The homepage identifies the software repository and demo pages identify their collection and breadcrumb.

## GitHub Pages

The source repository is `MobileHarness/mobileharness.github.io`. The [website](https://mobileharness.github.io/) and [native app repository](https://github.com/devilyouwei/MobileHarness) are maintained separately.

Select GitHub Actions under repository **Settings → Pages → Build and deployment**. The workflow in `.github/workflows/` validates pull requests and deploys successful builds from main. Astro uses the organization site's root base for assets, links and metadata. Commit dependency pins and the lockfile. Keep generated artifacts, credentials, model weights and private media outside version control.

## Project records

- [Implementation plans](docs/PLAN.md)
- [Validation results](docs/VALIDATION.md)
