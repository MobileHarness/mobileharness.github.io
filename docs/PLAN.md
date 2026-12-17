# Website initialization

## Scope

Initialize a small, frontend-only MobileHarness presentation website. Use Astro static generation and TypeScript; deploy build artifacts to GitHub Pages through GitHub Actions. The source repository is independent of the native iOS application.

## Ownership and files

- `src/pages/`: routes and page-specific composition.
- `src/layouts/`: shared HTML document, metadata and global stylesheet import.
- `src/components/`: reusable presentation components; begin with the site header.
- `src/styles/`: shared design tokens and base styles. Component-specific styles stay with their component.
- `public/`: assets served without transformation; begin with a favicon.
- `.github/workflows/`: pull request validation and main-branch Pages deployment.
- Root configuration: npm commands, pinned dependencies, TypeScript, Astro and formatting.
- `README.md`: implemented structure, local development and deployment instructions.

## Behavior and boundaries

The initial English homepage introduces the project and links to its source. It contains no simulated demo, unpublished paper link, backend, account system or external API. Subsequent real demo videos and a Cover Flow presentation are separate work. No React, animation library, state framework or empty future directories are needed for initialization.

Use `https://devilyouwei.github.io` as the site origin and `/MobileHarness-site` as the deployment base. Build to `dist/`. Internal asset URLs must respect the base path. GitHub Pages must be configured to use GitHub Actions before deployment.

## Validation

Install dependencies, run Astro/TypeScript checks, formatting checks and a production build. Check generated page links and assets under the project base path. Remote deployment is not part of initialization; report local checks separately from publication.

## Research showcase implementation

Replace the initial placeholder with the approved English academic showcase: homepage, six statically generated business routes, System/Light/Dark themes, Swiper Cover Flow and Motion entrances. Reuse actual screenshots and convert four source GIFs into MP4 and WebP posters. Content and software citation have one typed owner in src/content.ts. Shared media dialog loads on demand; only the active visible hero preview may autoplay, and all video playback is mutually exclusive. Reduced motion and Save-Data disable automatic previews. Add only src/pages/demos and public/media. Validate seven routes, theme persistence, keyboard dialog behavior, media requests, responsive layouts, formatting, types and build. Do not publish or commit automatically.

## Slogan and showcase refinement

Use “A Mobile Harness for Embodied Agents” as the visible project subtitle and software citation title. Preserve “A Smartphone-Driven Agent Harness for Robotics” in a homepage source comment as an alternative. Initialize Swiper at slide index 1 so both adjacent cards are visible on load, prioritize that poster, and remove the stage background, border and box shadow. Keep the media itself at a portrait aspect ratio without a surrounding decorative box. Validate types, formatting, production build and initial carousel layout.

## Link and theme icons

Add a shared inline SVG icon component for GitHub, sun and moon. Add GitHub marks to both Code links and replace the theme select with an accessible icon button. First visit follows the OS; clicking selects and persists the opposite light/dark theme. Reflect the destination theme in its label/title, retain keyboard focus styling, and use CSS to show the correct icon before scripts initialize. No external requests or runtime icon dependency is required.

## First-screen spacing

Reduce homepage hero top/bottom padding and tighten subtitle, maintainer and action spacing so the demo stage begins within the initial viewport. Keep heading sizes and media dimensions intact. Use a smaller mobile hero inset and reduce the showcase top padding. Validate formatting and build; inspect hero/stage positions in the browser.

## Robotics subtitle and conceptual eyebrow

Switch the visible homepage subtitle to “A Smartphone-Driven Agent Harness for Robotics”, retaining “A Mobile Harness for Embodied Agents” as the alternative comment. Use “Perception · Cognition · Action” for the hero eyebrow to match the project’s conceptual stages. Keep the software citation title unchanged because this edit concerns homepage presentation.

## Compact project metadata

Remove the duplicate hero action row. Render maintainer and Citation as a single centered, wrapping metadata row with user and quotation SVG icons. Keep Demos and Code in navigation, and keep the existing citation anchor. Remove unused hero action/button styles and document the current header.

## Hero typography refinement

Reduce homepage heading and subtitle sizes across breakpoints, and italicize the homepage subtitle. Scope subtitle styling to the hero so category-page typography remains independently readable. Keep existing spacing and layout.

## Eyes favicon

Replace the generic letter favicon with the existing transparent eyes emblem. Fit it proportionally onto a transparent square, generate a 64px PNG and a multi-size ICO, update the shared layout using base-aware URLs, and remove the obsolete SVG. Preserve the original logo asset. Verify output dimensions/transparency and build.

## GitHub Pages root deployment

Set the Astro site origin in `astro.config.mjs` to `https://mobileharness.github.io` and use Astro’s default root base for the GitHub Pages organization site. Continue using the existing normalized base for navigation and media, and use it for favicon URLs in `src/layouts/BaseLayout.astro` so the root base produces a single slash. Update the README with the current source repository, deployment URL and local preview path.

Run the repository checks and build. Check every generated page for valid local URLs and canonical metadata, then verify the assets served by GitHub Pages after deployment.

## Animated homepage decorations

Place the four supplied transparent GIFs in the open space around the MobileHarness title. In `src/pages/index.astro`, arrange two decorations on each side with staggered positions and subtle tilts. Keep their sizing and placement local to the homepage. Show and request the GIFs only on wide viewports with motion enabled, and keep the decorations out of the accessibility tree.

Update the implemented design in the README. Validate the build and check that all four GIFs load on desktop, the title remains clear, and the mobile and reduced-motion layouts omit the animations.

## Interactive paper

Use the existing NexArm control poster and recording as the homepage lead figure. Replace the rotating showcase with an on-demand recording linked directly for script-free use. Preserve the six capability routes, the other featured recordings in their collections, project links, theme preference and software citation. Give the index, figures and detail pages a common editorial type scale and rules. Animate the feedback path once on intersection, use a short category-content transition and open and return the native dialog from its trigger. Honor reduced motion and keep all content readable with scripts off. The homepage owns the reading sequence, DemoShowcase owns the lead figure, MediaCard and MediaDialog own recorded examples and playback, and global.css owns the shared editorial system. Reconcile README.md and verify the seven routes, focus return, motion preferences and responsive layouts.

## Loop the lead recording

DemoShowcase will play the existing muted NexArm MP4 inline whenever its figure is visible. Suspend playback while the document is hidden or the media dialog is open, and offer a pause control. Reduced motion defaults to a still poster with manual playback. Keep the recording link and its poster available with scripting off. Validate looping, pause and resume, modal handoff and the reduced-motion default in the built site.

## Animated capability tree

Add a homepage figure between the abstract and capability index. Mirror the current Actions/Tree source inventory in site-owned static data, including bare root members, nested nodes, read-only states and host-only functions. Render all edges and endpoints on the server. While visible, repeatedly sample one to three leaves and illuminate their shared ancestors from left to right. Show canonical paths and types; provide a pause control and a static reduced-motion view. Keep the website build independent of the native checkout. Check inventory parity, loop behavior and small-screen layout.

## Luminous capability tree

Recompose the existing capability figure as a wide, dark optical-fiber diagram. Use tapered bundles and a staggered canopy with a permanent gray topology. A narrow traveling highlight grows along the sampled edges, followed by a bright endpoint and an outward ring. Keep the same inventory, section anchor, accessible directory, visibility-aware sampling and reduced-motion behavior. Use the existing SVG paths for the glow and traveling light. Verify the rendered figure on desktop and phone.

## Agent exchange and endpoint captions

Keep the homepage integration as one CapabilityTree component. Extend its existing SVG with a left-hand Agent, outgoing Call and returning Result. Use one round clock for the exchange, path growth and the endpoint captions. Replace the bottom readout with collision-spaced labels along the right edge of the canopy at the sampled endpoint heights. Fit the full paths into two lines, pause the entire round together, and keep the catalog and static reduced-motion view accessible.

## Capability tree header

Use a small-cap title with full-size C and T. Remove its explanatory line. Keep one keyboard-operable play/pause button in the upper right and synchronize its icon, tooltip and accessible name with the animation.

## Full-width capability canvas

Let the dark tree figure span the viewport. Center the permanent Agent and tree geometry in the drawing area, independently of transient captions. Pan the drawing with a captured pointer, leaving its background and playback control fixed. Support touch and keyboard panning, including restoring the centered view. Remove the path directory and its references. Validate initial alignment, drag distance, full width and playback on desktop and phone.

Position the title and playback control independently over the full drawing surface in CapabilityTree.astro. Let pointer events pass through the heading to the canvas and keep the button interactive. Verify dragging in the space between them.

## Canvas breathing room and catalog edits

Add equal responsive space above and below the drawing inside the pannable field. Document the catalog's branch and member format. Bound sampling by the available endpoints so small inventories remain usable.

## Core technologies

Align the homepage design section with the three technical illustrations in the native project README introduction. Copy the current SVGs into public/media, explain each in English, and open each full-size SVG from its figure. Retire the overlay specific to the superseded feedback diagram. Preserve the design navigation anchor and verify all three built assets against their sources.

## Site-wide alignment and spacing

Share content gutters and a two-column grid across the homepage sections. Align full-width tree controls with the reading column, reserve the native proportions of lazy-loaded technical diagrams, and normalize figure captions, section boundaries and gallery spacing. Adjust detail pages through their common stylesheet. Check all seven routes at desktop, tablet and phone widths, including image and text alignment before and after media loads.

Use editorial title case for English page, section and demo headings. Edit the homepage and shared category/media titles at their source so repeated titles agree across routes and dialogs. Preserve product spelling and sentence-style body copy.

## Hero feedback loop

Add a compact triangular Perception, Cognition and Action animation to the left side of the first section. Keep the headline above it, group the explanatory sentence and demo action beside it, and retain the NexArm lead figure on the right. Build a self-contained SVG component with a directional trace, static arrows and reduced-motion fallback. Verify the loop, responsive placement, primary link and recording at common viewport sizes.

Refine FeedbackLoop.astro with an arrowless track and three synchronized phases. On arrival, briefly expand the station and send out a fading ring. After a short dwell, carry a tapered light trail down the next edge. Keep labels stationary and render a still diagram for reduced motion.

## Callable tree and reflected States

Keep every declared branch and render only Agent-callable actions as endpoints. Each illustrative round loads one branch. Sample up to three of its direct actions, or show a load-only round when it has none. Display up to two direct State names from that same loaded branch beside the Agent as it becomes visible. Do not inherit sibling, descendant or navigation-only ancestor States. Keep the full source inventory in JSON and preserve panning, pause and reduced motion.

## Capability branch spacing

Give each action its own vertical slot and reserve larger gaps between app and nested branch groups. Size the drawing and caption bounds from the resulting geometry. Check branch labels and projected captions on desktop and phone while preserving the centered Agent exchange.

Moderate the fan spacing and reduce the field padding. Size the displayed SVG independently of the inventory so extra nodes cannot increase the section height. Preserve branch separation and validate the total canvas height on phone, tablet and desktop.

## Concurrent App paths

Make multi-App calls common in the capability illustration. Sample two or three distinct top-level Apps in most rounds, select a callable branch and one direct Action per App, then light the union of the paths on the same clock. Retain single-branch and load-only rounds, the three-caption limit and direct-State visibility for the selected loads.

## Root and trunk hierarchy

Weight the System marker, direct app junctions, labels and incoming branches by depth in CapabilityTree.astro. Match active highlights to their underlying branch width. Keep the fan geometry, section dimensions and Action endpoints intact. Check branch-label bounds at desktop and phone widths.

## Visible State cloud

Use the mounted-view distinction between expansion and ancestor navigation. The illustrated mount keeps System expanded and selects one or more App paths per round. Reflect the complete union of their direct State declarations around the Agent, keyed by canonical path. Allow actionless and stateless branches in the selection; the right captions come exclusively from sampled callable Actions. Use staggered positions and varying text sizes with stable ownership labels, keeping the central exchange clear.

## Horizontal tree proportions

Shorten the System-to-App trunks and extend the outer Action fans into the lateral space. Give deep branches a longer reach and vary terminal lengths by canonical path. Keep the existing canvas height, vertical leaf spacing and drag behavior. Center the permanent drawing while reserving side room for reflected States and Action captions.

## Space-aware App junctions

Choose the horizontal position of each top-level junction from the space before its first child, allowing for its own label and those of nearby branches. Keep the existing vertical coordinates, outer endpoints and canvas size. Check the dense central apps for horizontal separation, label overlap and forward-running edges at phone and desktop widths.

## Uncaptioned homepage media

Remove the recording overlay from DemoShowcase and the numbered captions from the lead recording and technology diagrams. Keep the entire preview activatable, retain its independent pause control below the image, and preserve alternative text and full-size diagram links.

Remove the separate inline playback toggle and its styles and event handler. Use the image link to open the player with native controls. Keep the silent preview loop, visibility handling and reduced-motion behavior.

## Portrait lead recording

Let the left hero column set the media height in the two-column layout. Fill the right column from the headline to the project links, revealing more of the original vertical frame. Use a 4:5 portrait crop in the stacked layout and identical framing for the poster and playing video. Check alignment, playback and dialog activation at multiple widths.

## Current collaboration diagram

Copy the SVG referenced by the current native README into public/media. Version the Core Technologies figure URLs from the packaged file bytes at build time, using the same URL for the image and its full-size link. Verify the exact file served by the collaboration section against the source.

## Capability Tree diagram and Events

Copy the native README’s agent-actions-capability-tree.svg into public/media. Update the Core Technologies description and alternative text in src/pages/index.astro to distinguish results returned to callers from Events delivered to subscribers. Keep the existing versioned image and full-size link, and verify both against the source SVG.

## Reading and interaction motion

Keep text stationary and visible on first paint. In global.css and BaseLayout.astro, stage the homepage artwork, reveal only incoming media once, refine reading width and line spacing, and give links and controls quick press and release feedback. Keep native anchor scrolling. In CategoryPreview.astro, play at most one substantially visible preview, prioritizing keyboard focus and pointer hover. In MediaDialog.astro, coordinate the backdrop with the player, preserve scroll position and support interrupted opens. Verify normal and reduced motion, mobile layout, keyboard dismissal and script-free access.

## Capability Tree inventory and event delivery

Refresh src/capability-tree.json from the local Actions/Tree inventory and Swift declarations, including Vim.Files.replaceText and the bound Vision children. Separate native-only members from public Actions and States. In CapabilityTree.astro, keep the circuit board layout and reserve every fourth round for a single Event traveling from its source to a subscribed Agent. Distinguish Events from calls and results. Verify rendered paths, label spacing, direction, pause and compact layout against the snapshot.

## Faster particle travel

Use a single 150 ms travel time for both Agent links and every branch segment in CapabilityTree.astro. Align endpoint flashes and State arrivals with the faster pulses. Keep captions readable by holding the completed path before fade-out. Check computed durations and direction for calls, results and Events in Chrome.

## Core Technologies diagram viewer

Keep the versioned SVG links in src/pages/index.astro for modified clicks and script-free viewing. Mount one DiagramDialog.astro on the homepage. Open the selected diagram at a fitted size in a native modal with zoom, reset, mouse drag and native touch scrolling. Preserve its title and alternative text, keyboard dismissal, scroll position and focus. Reuse global dialog and backdrop styles without changing video playback. Check all three sources and compact screens.

## Four feature slides and demo collections

Replace the homepage category grid with FeatureCarousel.astro. Use Embla Carousel for centered snap points, drag and keyboard focus, and its wheel gestures plugin for horizontal trackpad input. Keep vertical page scrolling, previous and next controls, direct slide selection, a still preview option and a script-free layout. Only the visible selection loads its GIF. Package smaller looping excerpts from the project recordings and a clearly identified Interactive Apps screenshot sequence in public/media.

Group src/content.ts into Multimodal Interaction, Embodied Robotics, Interactive Apps and Coding & Creation. Keep all twelve examples, the #demos anchor and existing primary routes. Redirect the former photography and web routes to the merged collection. Update index, header, layout, global styles, demo pages and media cards. Keep the sitemap tied to the four collections. Verify gestures, static fallbacks, detail media, legacy routes and responsive layouts locally. Do not publish before review.

Reuse DiagramDialog.astro for enlarging demo screenshots and opening the GIF excerpts on demand. The detail pages keep the full recordings in MediaDialog.astro. Configure static redirects in astro.config.mjs.

On narrow screens compact the header brand and keep the theme control on the same row. With scripting disabled, present the same four linked panels in a vertical list. Keep the active feature reachable by Tab and mask decorative waves near slide text.

## Animated hero sky and robot paths

In FeedbackLoop.astro, layer drifting stars, occasional trails and brighter traveling color along the existing wave paths. Protect the copy with a softer region and move the main ribbons below the copy on phones. In DemoShowcase.astro, give the drone a banking hover path, the walker an upright counterclockwise circuit, and the rover a clipped lane that wraps after the right edge. Anchor the dancing arm midway up the right side. Preserve the Robotics link, original GIF motion, theme colors, reduced-motion stills and the local-only review workflow. Check complete motion cycles and layout at multiple viewport sizes.

Reserve a clear lane beneath the desktop actions in global.css so the rover crosses the full hero, including the left edge, without covering controls. Remove whole-stage hover scaling to keep both clipping edges fixed. Use the existing right-side layout for reduced motion.

## Continuous sky and inward-facing walk

Extend the sky in FeedbackLoop.astro behind the header using shared header dimensions in global.css. Keep the orbit aligned with the headline and navigation controls above the sky. Change DemoShowcase.astro so the walker follows the inside of a circle with its head pointing to the center. Raise the drone into the space below the navigation, allowing for the stacked mobile layout. Verify orientation at quarter turns and clearance throughout the flight in the local build.

## Orbit placement and walker cadence

Raise the Earth and its orbit together in FeedbackLoop.astro. Shift the walker left in DemoShowcase.astro, leaving clearance for copy and the narrow screen edge. Pack the original walking GIF's sixteen 110 ms frames into a lossless WebP strip in public/media. Drive the frame strip and orbital motion with matching CSS clocks. Each pair moves 60 degrees with a short transfer and a longer planted pause. Six pairs form a counterclockwise lap. Keep the head inward and preserve the static reduced-motion image. Check phase alignment, motion boundaries and narrow layouts locally.

## Walker orbit clearance

In DemoShowcase.astro, size the orbit and walker together so the head traces a visible inner circle. Fit the larger path between the text and arm on desktop and within the stacked scene on mobile. Preserve the synchronized steps, inward orientation and reduced-motion still. Sample a full turn and verify head clearance and surrounding controls.

## Larger walker and leftward travel

Increase the walker frame in DemoShowcase.astro while preserving a generous orbit. Move its center into the space to the left of the arm. Fit the path to the available width, keeping the header, copy, controls and other robots clear. Preserve the foot timing and inward orientation. Verify actual text bounds across breakpoints and adjust the hero subtitle measure in global.css where needed.

## Mobile hero framing

In FeedbackLoop.astro orient the animated ribbon along the full height of the phone hero and soften it through the text. In DemoShowcase.astro reduce the arm within the same right-side area and lift the rover. Let global.css fit the stacked scene to the available portrait viewport below the controls, with a minimum scene height for short screens. Keep the desktop hero unchanged. Verify the complete wheels, reading contrast and robot clearance on mobile locally.

## Mobile flight above the headline

Reserve a flight area between the header and copy in global.css. Keep the Earth aligned with the headline in FeedbackLoop.astro. In DemoShowcase.astro, position the drone within the top area and the three ground robots below the actions, using one shared Robotics link. Preserve the desktop paths. Check the entire flight for navigation and text clearance, and verify the small viewport fit locally.

## Upper hero orbit

Move the Earth orbit toward the top of the desktop hero and into the right side of the phone flight area in FeedbackLoop.astro. Enlarge all three stage labels while retaining their pulse. Narrow the mobile flight container in DemoShowcase.astro so the drone uses the left side of the same strip. Preserve header controls and headline placement. Check label clearance and the full flight locally and update the site README.

## Responsive layout polish

In global.css adapt hero spacing and type to short phones and laptops, bound the landscape robot stage, and balance technology diagrams against adjacent copy. Coordinate compact header and flight clearance with FeedbackLoop.astro and preserve robot travel in DemoShowcase.astro. Use a side-by-side FeatureCarousel.astro layout for wide landscape phones. Check breakpoint transitions, orbit and rover clearance, slide controls, diagrams and document overflow in local Chrome. Update the site README and validation notes.

## Viewport sections and rover baseline

In global.css add breathing room above the phone headline without shifting the flight area. On desktop size the homepage sections to at least the viewport, counting the header in the hero. Center short sections and use native vertical snapping with free scrolling inside long sections and an accessible footer. Keep demo pages and narrow screens independent. In FeedbackLoop.astro lower the desktop orbit so the pulsing top label clears the brand line. In DemoShowcase.astro anchor the looping rover one CSS pixel above the hero edge, compensating for the shared transparent GIF margin without cropping any frame. Check scrolling, anchors, heading and rover geometry in local Chrome and reconcile the site README.

Apply viewport minima and native snapping on phones as well. Let CapabilityTree.astro fit its existing responsive SVG viewBox in a full-height canvas. Keep the stacked mobile feature card and pager together where room permits, with natural overflow for short screens.

Chrome returned to the same snap point on repeated short wheel ticks. Add a homepage wheel handler in src/pages/index.astro for discrete vertical steps at section boundaries. Leave touch, keyboard, zoom, horizontal gestures, dialogs and scrolling within tall sections to the browser. Verify short wheel bursts in both directions and recheck the two near-fit hero sizes.

## Responsive capability tree

Share the Features heading row, typography and gutters through global.css and FeatureCarousel.astro. In CapabilityTree.astro reserve that row above the drawing. Fit branch spacing to the remaining height on phones and compensate horizontal compression on labels and markers. Recompute vertical travel from the fitted diagram on resize. Clip horizontal overhang at the section edges while keeping the tree recoverable. Preserve page swipes, keyboard controls, captions and animation timing. Verify responsive sizing and extreme drag positions locally and update README.md.

The vertical stops are the outer section edges, including the heading area. Keep the initial fit below the heading, but clip at the whole section and allow the drawing to pass behind the fixed heading and playback control. Derive separate top and bottom limits from the full section and the permanent branch tips. Verify occlusion, reverse dragging and the playback button at the upper stop.

## Wide tree and detail zoom

In CapabilityTree.astro fit the tree to more of the section height on wide landscape displays, leaving space for the fixed controls in the top corners. Support focal pinch zoom on touchscreens and trackpads, Ctrl-wheel and keyboard zoom. Keep normal vertical page swipes, clip the zoomed SVG inside the section, and allow panning to both ends. Provide a reset to the fitted view. Check narrow and wide geometry, gesture transitions and page scrolling in local Chrome and update README.md.

## First tree entrance

In CapabilityTree.astro derive reveal times from parent arrivals and branch length. On the first substantial viewport entry, send a pulse from Agent to System, draw each trace outward with a bright leading edge and light its terminal and label. Start the existing demonstration only after the reveal. Keep the tree complete on re-entry, interruption or reduced motion. Check scrolling, direct navigation, pause and mobile layout in local Chrome. Update the site README and validation notes.

## Stable feature previews

In FeatureCarousel.astro size each screen independently of its network image, using the phone and robotics poster proportions. Keep a loading indicator inside the reserved frame until a poster or active GIF decodes, then fade in the ready layer. Keep stills available during GIF loading and failure. Release inactive GIFs and ignore stale completions. Cover slow, cached and failed responses, slide changes and reduced motion locally. Update README.md.

## Transparent tree heading

Remove the heading background and box shadow in CapabilityTree.astro. Preserve stacking and pointer behavior so only glyphs cover the moving branches. Verify the overlay in both themes and update the site README.

## Diagram fades and inline citation

In src/pages/index.astro place the existing citation anchor and copy controls inside the design section so the homepage has one final scroll stop. In global.css use an ordinary content gap and fade the whole diagram frame once. In BaseLayout.astro wait for each visible diagram to decode and retain immediate display without scripting or under reduced motion. Check delayed and cached media, modal opening, anchor navigation and copying on desktop and phones. Update the site README and validation notes.

## Core Technologies descriptions

Compare each homepage SVG and its labels with the corresponding MobileHarness README figure. In src/pages/index.astro keep the matching diagram titles, alternative text and modal links, and render the README captions as individual paragraphs. Retain a standalone site build. Verify rendered copy and narrow-screen layout. Record the source in the site README.

## Concise diagram descriptions

Summarize each README mechanism in one paragraph in src/pages/index.astro. Omit task examples and specific App paths from the visible copy. Preserve the diagram-specific alternative text and modal controls. Update the site README and verify the rendered summaries.

Clarify in the second description that Events emitted by App Nodes can trigger responses from subscribed Agents.

Describe simultaneous Signal input and behavior programming in the first paragraph, with separate input channels by modality and concurrent Action scheduling and execution across output channels.

In the first diagram description, distinguish interruptible execution from the ReACT loop that uses observed Action Results and State to guide the next decision.

Limit the full-duplex rewrite to the opening. Restore the README explanation of independent channels, Perception, Cognition and direct result delivery, retaining interruption and ReACT feedback. Leave the other descriptions unchanged.

Order the first description by full-duplex channels, Perception and Cognition Agent responsibilities, then Interrupt Signals and the ReACT feedback loop.

Expand the second description in src/pages/index.astro to explain how Agents use Actions, how App Nodes form the tree and what each of the four capability types provides. Keep the wording independent of specific Apps.

Use the third figure in src/pages/index.astro to explain collaboration through Gateway with Assistant and Writer, including code-based illustration, document design, games and animated effects. Preserve the distinction between acceptance and completion.

Make programming explicit in a separate sentence describing Writer’s creative capabilities.

## Footer slogan

Update the shared SiteFooter.astro slogan on the homepage and four demo pages. Preserve the links and layout.

## Writer example order

In src/pages/index.astro order Writer examples by increasing complexity, ending with interactive game development.

## Editorial emphasis

Italicize the shared SiteFooter.astro slogan. In src/pages/index.astro emphasize selected technical concepts and role names using semantic inline markup. Preserve the text and check line wrapping.

## Feature recordings and media organization

Group public/media by brand, hero, diagrams and demos/<feature slug>. Keep favicons at the root. Update BaseLayout, SiteHeader, DemoShowcase, FeedbackLoop and the index diagram lookup together. Move the incoming folder outside public to ignored local storage. Only publish optimized MP4 and WebP pairs, retaining the original files locally. Preserve the orientation and audio of two arm recordings, the workspace recording and two game recordings. Start Geometry Ninja at 07:20 and cover the private notification during the final round.

In src/content.ts, give each feature its own cover independent of gallery order. Keep the GIF links on their matching examples. FeatureCarousel uses the existing stills and animations. The demo route, MediaCard and MediaDialog present the new examples first, distinguish audio from silent footage, show durations and load recordings on request. Keep direct links and image zoom. Adjust global.css for portrait playback. Document additions and replacements in README.md. Check media streams, page assets, responsive playback, formatting, types and the static build.

Also hide the brief Bubble Tap notification. Hold only the top strip from immediately before each notification while the rest of the recording continues. End Geometry Ninja on the score, before Control Center appears.

## Lightweight Features previews

Replace the four homepage GIF requests with short, silent H.264 loops in the existing public/media/demos feature folders. Use the listening, arm conversation, four-window and Geometry Ninja recordings. Keep the hero unchanged. In src/content.ts and the demo route separate homepage cover selection from gallery GIF links so existing examples still open their original GIFs. FeatureCarousel.astro shows WebP posters and only loads the visible, selected preview when playback is enabled. Stop and release previews on pause, slide change, section exit or tab hide. Keep manual playback with reduced motion, static rendering without scripts and stills on video failure. Document the asset convention in README.md. Measure transfer sizes, verify playback and fallbacks in responsive layouts and run the site checks and build before local preview.

## WebP hero robots

Convert the drone, rover and arm in public/media/hero to animated WebP and compress the existing walker sprite strip at its full resolution. Keep the source files under ignored media-originals. Update DemoShowcase.astro to reference the WebP exports while preserving CSS paths, frame cadence and the reduced-motion PNG sources. Leave the rest of the homepage unchanged. Update README.md and verify dimensions, transparency, loop timing, responsive loading, transfer sizes and the production build.

## Phone-sized robot animations

Use the existing 520 CSS pixel phone breakpoint in DemoShowcase.astro to offer two WebP density candidates per robot in public/media/hero. Generate them from the original GIFs and lossless walker strip, keeping the same frame order, delays, transparency and sixteen equal walker cells. Let the browser choose one candidate before download. Preserve larger layouts, CSS paths and reduced-motion PNGs. Update README.md and verify file sizes, motion, responsive selection, requests and first-load bytes on local builds.

## Deferred Capability Tree setup

Keep the complete inline SVG and its initial section height in src/components/CapabilityTree.astro. At build time derive vertical travel limits and the right edge of each caption band from the same monotone trace endpoints used for rendering. Embed the compact geometry in the SVG. Retain viewport fitting and text measurements in the browser.

Schedule one interaction setup at idle after the first paint opportunity, with a timer fallback. Direct navigation, the first visible part of the tree, focus or pointer input must be able to start setup immediately. Avoid triggering at the shared boundary of the hero and the tree. Index actions by parent in one pass. Preserve the 65% entrance threshold, one-time reveal, motion preferences, keyboard and pointer controls, resize and offscreen suspension. Update README.md and verify geometry against browser path bounds, delayed and immediate startup, interaction, static rendering, timings, checks and build. Keep this change local.

During fitting, read section and field geometry before writing SVG transforms. Cache the relative center and viewport extents for drag limits and refresh them on resize. Keep zoom anchoring in client coordinates.

Use the same minimum visible fraction for setup and offscreen suspension so a shared edge with the hero cannot keep later rounds running.

## Mobile Features autoplay

In src/components/FeatureCarousel.astro, allow native muted inline autoplay only on the visible, selected preview. Keep a browser refusal local to that preview. On refusal, load an animated WebP of the same clip from the existing public/media/demos feature directory and retry the MP4 on a touch gesture. Preserve the still poster if playback and animation are unavailable. Release both sources and ignore late completions on slide change, pause, section exit or tab hide. Respect reduced motion and manual pause. Document the fallback export in README.md and test both permitted and denied playback, source cleanup, gestures and transfer behavior on local builds.

## Hello recording for Multimodal Interaction

Keep the original hello.MP4 in ignored media-originals. Cut just before the Control Center transition at 49.17 seconds. In public/media/demos/voice export a full H.264/AAC recording, a WebP poster, a silent MP4 loop and its animated WebP fallback. Retire the two superseded homepage preview files while retaining the Start Listening recording, still and GIF. In src/content.ts select hello as the voice cover and first gallery example, describing the captioned interaction and recorded sound effects. Keep the existing carousel, gallery, sharing and player interfaces. Update README.md and validate the cut, media formats, poster, preview fallback and gallery playback on the local build.

## Articulated hero robots

Replace the rotating walker strip and shape-changing loops with original articulated 3D models in src/components/robot-models.ts. Keep the white humanoid, quadcopter, wheeled rover, industrial arm and phone displays. Walk continuously on a ground plane with alternating planted feet, knee flexion, counter-swinging arms and upright turns. Couple the wheels to travel, the drone bank and mounted phone to flight, and the arm joints and phone cradle to a fixed base.

Use a shared transparent WebGL 2 canvas and instanced rounded parts in src/components/robot-renderer.ts. DemoShowcase.astro owns responsive placement, animation time, visibility and motion preferences. Keep one Robotics link and the existing hero copy and flight and rover lanes. Replace obsolete animations in public/media/hero with matching static renders for reduced motion, missing scripts and unavailable graphics. Update hero-specific styles in src/styles/global.css and the site README. Verify full cycles, foot contact, clearance, graphics fallback, transfers and the build locally.

## Base-driven arm heading

In src/components/robot-models.ts use the bottom swivel as the only horizontal axis. Align the phone with the arm's reach and use a rigid end bracket. Preserve shoulder, elbow and wrist movement within the vertical plane. Refresh public/media/hero/arm-still.webp and the site README. Check the phone normal against the base motor for a full sweep and review the projected silhouette and responsive layout.

## Planet and three orbiting moons

Replace the fixed diagram in src/components/FeedbackLoop.astro with a rotating Earth and three textured moons. Keep the sky, the existing orbit footprint and final planet diameter across breakpoints. In src/components/planet.ts project the same inclined orbit for the moons, path and focus label. Draw the far side behind Earth and the near side in front. The nearest moon identifies Perception, Cognition or Action. Use local NASA surface, cloud, light and lunar textures and a static WebP fallback in public/media/hero. Retain the names for assistive technology and static viewing. Remove superseded styles and media.

Start a top-of-page load with a close camera, then recede into the normal homepage. Skip the entrance on deep links, reduced motion or interaction, and suspend rendering offscreen and in hidden tabs. Restore the static illustration if graphics or textures fail. Document sources and behavior in README.md. Validate motion, occlusion, the initial and resting layouts, reduced motion and the static build locally.

## Continuous homepage sky

Keep the existing FeedbackLoop.astro gradient, stars, meteors and ribbons visible throughout the entrance in both themes. Remove the separate loading backdrop and the procedural sky in src/components/planet.glsl. Render the orbit on transparency from the first frame. In src/components/planet.ts use camera progress to reveal the header, copy and robot layers, leaving the original background animations uninterrupted. Keep the input, fallback and reduced-motion paths. Update README.md and compare the opening and resting sky on desktop and phone layouts in docs/VALIDATION.md.

## Foreground camera entrance

In src/pages/index.astro group the hero copy, actions and DemoShowcase in one foreground plane. Keep the sky and orbital canvas independent. In src/styles/global.css preserve the responsive grid and clip the approaching foreground to the hero. In src/components/planet.ts use the orbit clock and projected planet position to bring that plane and the header into view from near the camera. Fade them in during the pullback and clear projection on completion, input, motion preference change or failure. FeedbackLoop.astro owns pre-render visibility. In DemoShowcase.astro measure robot positions independently of the camera magnification. Keep the resting layout and continuous robot motions intact. Update README.md and check the transition, layout, input and fallbacks in both desktop and phone viewports for docs/VALIDATION.md.
