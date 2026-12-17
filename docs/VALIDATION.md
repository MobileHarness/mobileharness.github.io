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

## Features carousel and collections

Tested the static build locally in Chrome. Reviewed four slides at 320, 390, 800 and 1440 pixels. Mouse drag, horizontal wheel and simulated touch advanced the selection. Vertical wheel input scrolled the page. Checked keyboard selection, looping, the still preview control, reduced motion and the script-free list. Every selected panel opened its collection. All four MP4s, eight screenshots and four GIFs opened successfully. Verified the two legacy redirects and reopened all three Core Technologies diagrams with zoom. Mobile checks used browser emulation.

## Hero motion paths

Checked the local production build in Chrome at twelve widths from 320 to 1920 pixels. Sampled the four quarter turns and return point of the upright counterclockwise walk. The rover left the right edge before reentering at the left, with clearance below the hero controls and no horizontal page overflow. Live samples showed drone travel, changing star transforms, wave geometry and highlight offsets while the arm stayed anchored. Checked the Robotics link, light and dark themes and reduced motion with all four still images and no active hero animations. Phone widths used browser emulation.

## Continuous sky and inward-facing walk

Chrome checks at twelve widths from 320 to 1920 pixels placed the sky at the top of the page without horizontal overflow. At each quarter turn, the walker’s feet pointed down, right, up and left respectively. The 11-second loop returned to the starting position. Sampled a 13-second flight at 100 ms intervals to check clearance from desktop navigation and mobile action links. Verified the theme control remained interactive. These checks used local browser emulation.

## Walker cadence and orbit placement

Sampled the 16 displayed frames in Chrome at their midpoints and checked that the position held at the start and after the second step. The six 60-degree sectors returned to the same position and first frame at 10.56 seconds. Checked the leftmost arc at widths of 320, 390, 760, 768, 1024 and 1462 pixels. Reduced motion selected walker-still.png. Reviewed the raised Earth and orbit in the local desktop layout.

## Walker orbit clearance

Sampled a full lap and drone flight in local Chrome at ten widths from 320 to 1920 pixels. The inner radius measured 18–45 CSS pixels. The outer frame envelope cleared the text, viewport edges, drone, arm and rover lane. The step frames and timing remain unchanged.

## Larger walker and leftward travel

Sampled the walking path in local Chrome at 22 widths between 320 and 1920 pixels. Checked the outer frame envelope against the visible text lines, screen edges, drone, arm and rover lane. At 1462 pixels the orbit radius increased from 83 to 100 CSS pixels and the walker frame grew from 100 to 138 pixels tall. Reviewed the leftmost step at desktop, tablet and phone widths.

## Mobile hero framing

Chrome emulation covered eleven phone viewports from 320 × 690 to 440 × 956, plus a 1462 × 900 desktop check. The ribbon canvas started at the top, with the vertical transform confined to compact screens. The rover frame cleared the viewport bottom by 10–18 CSS pixels on phones. Sampled the full walking cycle for clearance above the rover lane. Reviewed light and dark layouts locally without physical device testing.

## Mobile flight above the headline

Sampled a full 13-second flight every 100 ms in Chrome across 12 portrait viewports from 320 × 690 to 760 × 1024. The drone cleared the navigation and headline by at least 8 CSS pixels. The rover cleared the bottom by 11–18 pixels. Checked reduced motion, the robotics link and wider layouts at 768 and 1462 pixels. No physical phone was tested.

## Upper hero orbit

In local Chrome, sampled the 13-second flight and label pulses every 100 ms at 12 viewport sizes from 320 × 568 to 1920 × 1080. The three labels stayed inside the viewport and clear of the navigation controls and first headline span. The drone frame can cross the orbit area. Reviewed the rightmost flight position on phones and the header at tablet and desktop sizes. No physical device was tested.

## Responsive layout polish

Checked 36 Chrome viewport sizes from 320 × 568 to 2560 × 1440, including landscape phones and both sides of the 760px breakpoint. Sampled 13 seconds at 100 ms intervals. Short phones initially clipped the rover, landscape drone frames reached the headline and short desktop windows left insufficient clearance between the walker and rover. Rechecked the adjusted geometry for text, control and robot intersections and horizontal overflow. Landscape phones allow vertical scrolling to the ground scene. At six sizes, checked all four carousel panels, advanced the carousel and opened, zoomed and closed a technology diagram with reduced motion enabled. These checks used local browser emulation, without physical devices.

## Viewport sections and rover baseline

Local Chrome checks covered 36 sizes from 320 × 568 to 2560 × 1440. Each homepage section met the viewport minimum including the header in the first screen. The rover lane ended one CSS pixel above the hero edge in every case. The GIF has five to ten transparent bottom rows depending on the frame. Sampled motion every 100 ms over 13 seconds and verified clearance from text, controls and the rover lane. Checked the desktop orbit against the brand and watched for horizontal overflow.

Short wheel ticks initially snapped back. Retested both directions at 1440 × 786 and 390 × 844 with the wheel handler. Six emulated upward swipes at 390 × 844 reached offsets 844, 1688, 2532, 3214, 4058 and 4240, covering the long technology section and footer. Physical mobile browsers were not tested.

## Responsive capability tree

Compared tree and Features heading positions in local Chrome at twelve viewport sizes from 320 × 568 to 1920 × 1080. Checked branch label intersections, horizontal clipping, both vertical stops against the section rather than the heading, Home reset and page width. At 390 × 844 the fitted drawing was 670 CSS pixels tall. The outer terminal pads stopped within two pixels of the section edges. Reversing the mouse by 12 pixels after an overshoot moved the tree back by 12 pixels. Verified heading occlusion, the pause control, a two-axis touch drag, a vertical page swipe and the next carousel button. Touch checks used emulation without a physical device.

## Wide tree and detail zoom

Chrome layout and pan checks covered 17 viewport sizes including 1099 and 1100 CSS pixels wide. At 1454 × 789 the fitted SVG height grew from about 595 to 757 CSS pixels. Checked upper branch clearance through 3440 × 1440. Emulated horizontal and vertical two-touch pinches at 390 × 844 reached 3.67× and returned to 1× without changing page zoom or scroll position. Single-finger swipes continued through the tree. Verified Ctrl-wheel, 5× clamping, both vertical stops, keyboard zoom, double-click and Home reset. Physical trackpads, phones and Safari gesture events were not tested.

## First tree entrance

Verified the 244 paths and 1182 ms entrance on the local Chrome build. Inspected the root pulse, branch tips and terminal fade at 330, 610 and 840 ms. Desktop and phone wheel navigation and direct fragment entry played once. Emulated phone swipes reached offsets 844, 1688 and 844 with the entrance count remaining one. Leaving early or pausing revealed the complete drawing. Reduced motion skipped the entrance. No physical device was tested.

## Stable feature previews

In local Chrome, held both first-slide requests at 1257 × 750. The empty phone frame, poster and animated preview all measured 197 × 428 CSS pixels. Verified the loading ring and sampled opacity during the fade. At 390 × 844 the frame stayed 157 × 340 during GIF failure, full failure, reduced motion and warm reload. A failed GIF retained the poster and two failed sources displayed the unavailable message. Rapid navigation across all four slides left one active GIF. No physical device was tested.

## Transparent tree heading

Dragged the tree behind the title in light and dark Chrome previews at 1280 × 720. Verified a transparent heading, no box shadow and the foreground stacking order. Inspected the dark preview for visible traces between the letters.

## Diagram fades and inline citation

In local Chrome at 390 × 844 and 1440 × 786, the homepage had four top-level sections. The citation link brought the copy controls into view, Copy reported success, and the diagram modal opened. Each of the three figures faded once. With the first SVG held back, opacity progressed from 0 to 0.31 to 1 after release. Reduced motion showed all three immediately with no transition.

## Core Technologies descriptions

All three site SVG files matched the application README assets byte for byte. The five rendered paragraphs matched the source captions after removing Markdown formatting, and all three alternative texts matched. Local Chrome showed no horizontal text overflow at widths of 320, 390, 768 and 1440 CSS pixels. All three diagram dialogs opened and closed.

## Concise diagram descriptions

Local Chrome rendered three summary paragraphs without the named examples or horizontal overflow at 320, 390 and 1440 CSS pixels.

## Feature recordings and media organization — 2026-12-16

The five source files totaled 2,007,318,571 bytes. Their MP4 exports totaled 87,329,024 bytes, a 95.6% reduction including the Ninja cut. The build contained no originals. All 37 relocated media files matched their previous contents byte for byte. All 44 distinct media paths in the rendered HTML resolved.

| Example                    | Duration | Frame size | MP4 size (MB) | Sound  |
| -------------------------- | -------- | ---------- | ------------- | ------ |
| Following Movement         | 0:45     | 720 × 1280 | 10.98         | Yes    |
| A Conversation With NexArm | 8:14     | 480 × 848  | 22.05         | Yes    |
| Managing Four Windows      | 4:13     | 720 × 1566 | 24.74         | Silent |
| Geometry Ninja             | 2:19     | 720 × 1566 | 15.59         | Yes    |
| Bubble Tap                 | 3:14     | 720 × 1566 | 13.96         | Yes    |

FFmpeg decoded all five exports without errors. Each file had H.264 High, square pixels, yuv420p, AAC-LC and the MP4 index before the media data. Audio and video durations differed by less than 0.02 seconds. The workspace recording measured −91 dB peak in both the source and export. The two camera clips used +23 dB (follow) and +2 dB (conversation) of gain. The games used −2 dB. Geometry Ninja spans 07:20.0 to 09:39.3 of the source and ends on the 140-point score. Checked the held notification areas in the Ninja and Bubble exports at 122–124.5 and 79.5–81.5 seconds respectively.

Astro checks, Prettier and the production build passed. Chrome and Playwright WebKit at 390 × 844 and 1440 × 900 loaded all four galleries without requesting MP4s before selection. All nine recordings played, matched their displayed durations, sought near the end and released their sources on close. Each gallery opened its GIF in the image viewer. Chrome also decoded all four homepage posters and animated covers without fetching videos. At 320 × 568 a blocked video displayed the error and direct link, Escape restored focus, the next video played and screenshot zoom opened. A direct MP4 link worked with scripts disabled. These are desktop engine checks with responsive viewports. Physical devices and native app behavior were outside this run.

Firefox playback remains unverified. The Playwright Firefox 162 build could not open its profile, and the 142 build stalled on startup after a graphics error. Neither reached a demo page.

## Lightweight Features previews — 2026-12-16

The four homepage animations totaled 906,781 bytes in MP4 versus 5,057,263 bytes in GIF, an 82.1% reduction in combined animation file size. This excludes posters, the unchanged hero and galleries. All four files contain a single H.264 stream with the MP4 index before the media. The built homepage references no gallery GIFs. Each demo page still links to its original GIF.

Chrome at 1366 × 820 and Playwright WebKit at 390 × 844 requested no preview before reaching Features. Only the selected slide had a video source. All four silent inline loops played, pause and exit removed the source, rapid switching settled on the requested slide and reduced motion allowed manual playback. Chrome also passed simulated autoplay denial and retry, a missing preview with poster fallback, gallery navigation and GIF opening. Without JavaScript the page retained four posters and no video sources. These checks used desktop browsers with responsive viewports. Astro checks, formatting and the static build passed.

## WebP hero robots — 2026-12-16

The four motion assets dropped from 1,061,631 to 514,172 bytes (51.6%). WebP quality 85 preserved every alpha value and the original dimensions. The drone, arm and rover each retained sixteen frames, their frame delays, and infinite loops. The walker retained the full 4096 × 384 sprite strip. The CSS timing and motion paths were unchanged.

Chrome at 390 × 844 and 1440 × 900 loaded the local production homepage without scrolling. The sum of encoded navigation and resource body sizes fell from 1,180,155 to 632,638 bytes (46.4%). Neither viewport requested GIFs. With CSS motion paused, successive desktop samples showed frame changes for all three animated WebPs. Chrome selected the four PNGs and stopped the walker under reduced motion. A macOS WKWebView at 390 × 844 decoded all four WebPs. These measurements cover local transfers and desktop browser engines, not real-device load times. Astro checks, Prettier and the static build passed.

## Phone-sized robot animations — 2026-12-16

The 2× mobile set totals 270,924 bytes and the 3× set totals 362,396 bytes, compared with 514,172 bytes for the larger layout. The exports retain transparency and the three animated WebPs preserve all sixteen frame delays and loop settings. Both walker strips contain sixteen equal cells.

Local Chrome at 390 × 844 transferred 389,474 bytes at 2× and 480,946 bytes at 3× before scrolling, down from 632,638 bytes with the full-size set. Each cold load requested exactly four robot images. The 320 × 568 (1×) and 520 × 930 (2×) layouts selected the smaller set. At 521 × 930 (3×) and 1440 × 900 (1×), Chrome used the full-size set. Rotating from 390 × 844 to 844 × 390 and back switched sources in both directions. Reduced motion at 390 × 844 used the original PNGs and disabled the walking animation. No horizontal overflow appeared. These checks used simulated viewports and pixel densities, without a physical phone.

## Deferred Capability Tree setup — 2026-12-16

In five local Chrome loads per CPU setting at 390 × 844 and 3× density, the previous tree script executed synchronously in a median 10.9 ms at normal speed and 32.3 ms at 4× CPU slowdown. Performance marks on the local build measured 0.1 ms and 0.8 ms respectively for the new synchronous bootstrap, and 0.4 ms and 1.3 ms for the separate idle callback. These intervals measure script execution including any layout it forces. They exclude subsequent rendering, observer callbacks, network time and SVG parsing. They are not page load times or physical-device measurements.

The browser made zero tree getBBox calls during setup. A separate comparison of the precomputed limits against all 244 paths found identical vertical bounds. All 133 caption samples were at or beyond the measured right edge by less than one SVG unit. With idle work held back, the first screen kept the controls uninitialized, scrolling to 48% initialized the controls without starting the reveal and full entry started it. Direct anchor navigation, interrupted entry, returning without replay, pointer dragging, keyboard zoom and reset, pause and resume, Event rounds, portrait refitting, reduced motion, focus, timer fallback and the script-free SVG passed.

An initial desktop test found that touching the viewport edge kept rounds active after returning to the hero. Applying the 0.1% threshold on exit fixed it. The first mobile test reversed the smooth anchor scroll while it was still moving and left 27 pixels visible. Waiting for the anchor to settle before scrolling back verified full suspension.

## Mobile Features autoplay — 2026-12-16

Chrome and Playwright WebKit at 390 × 844 and 1440 × 900 played all four silent previews. Neither engine requested preview assets before scrolling to Features or requested fallback animations during normal playback. At phone dimensions, simulated rejection of the first play request displayed the matching WebP and allowed the next slide to play video. A separate touch retry restored the MP4. With all play requests rejected, successive screenshots of each animated cover differed 700 ms apart. Each export is 240 pixels wide and loops indefinitely at 8 fps.

Both engines passed manual pause, reduced motion with manual start, section exit, simulated document hiding, delayed rejection after reselection, fallback image failure with manual retry, and script-free poster checks. The LAN preview served the homepage and returned HTTP 206 for a video range request. These tests used desktop engines with simulated phone viewports. Hardware power settings and physical phones remain unverified.

## Hello recording for Multimodal Interaction — 2026-12-17

The 92,071,982-byte source ends with Control Center. The first visible transition occurs near 49.21 seconds. The 6,738,705-byte export ends at 49.167 seconds with the camera window closed and the final reply visible. Its H.264 High video is 720 × 1566 at 30 fps with square pixels and yuv420p. The AAC-LC track preserves the chime and shutter sound. The conversation appears in captions. The 480 × 1044 poster and 11-second silent 360 × 782 loop start at 4.75 seconds. The 240 × 522 fallback has 88 frames at 125 ms per frame. Both MP4s decode cleanly with the index before the media data. The build excludes the original recording.

Local Chrome and Playwright WebKit at 390 × 844 and 1440 × 900 played the preview without fetching the full recording or fallback. With autoplay denied at phone width, both showed the animated WebP and released it on pause. Following the cover opened the three-item gallery with the new share image and the existing Start Listening GIF link. Opening the first card played the 49-second video, seeking to the last 80 ms worked and closing released the source. The LAN server returned HTTP 206 for a range request. Astro checks, formatting and the static build passed. These checks used desktop engines, without physical phones.

## Articulated hero robots — 2026-12-17

Sampled the walk every millisecond over 9.12 seconds. All 16 alternating contacts completed with at least one foot planted at every sample. The center traveled at 44.78 model units per second throughout the turn, and planted soles moved less than 0.000001 model units between samples. Inspection found an abrupt foot pitch reversal at the top of the swing. The corrected angle passes continuously through zero. Inspected rendered poses for all four models.

Local Chrome and Playwright WebKit checked 17 viewport sizes from 320 × 568 to 1920 × 1080, including portrait tablets, landscape phones and both sides of the 760-pixel breakpoint. The robots cleared the copy and rover lane with no horizontal overflow. Checked light and dark layouts, the Robotics link, live reduced-motion changes, offscreen suspension, simulated tab hiding, resumption and stills with scripts or WebGL disabled. Chrome also recovered from simulated graphics context loss.

At 390 × 844, Chrome reported 59,985 encoded bytes for the four WebP stills and the showcase script together. This excludes shared styles and other page assets. These are desktop browser tests with responsive viewports. Phone hardware, battery use and sustained mobile rendering speed remain unmeasured.

## Base-driven arm heading — 2026-12-17

At 7,601 samples over one 7.6-second cycle, the phone's projected horizontal normal matched the bottom swivel's reach direction within 0.000001 degrees. The screen swept from approximately −32° to +74° relative to the viewer and returned to its initial pose. These are illustrative model angles. Reviewed 16 rendered poses and regenerated the still from the opening pose. The local build and Astro checks passed. Chrome and WebKit repeated the 17 responsive layouts and motion fallback checks successfully.

## Planet and three orbiting moons — 2026-12-17

Local Chrome and Playwright WebKit exercised the opening and resting scene. At 390 × 844 the rendered Earth radius decreased from 82.68 to 17.65 CSS pixels. At 11 viewport sizes from 320 × 568 to 1920 × 1080 the settled canvas fit the orbit frame and retained the original Earth diameter. Checked the 760 and 761 pixel breakpoints, landscape phones and document width.

Reviewed timed frames showing Perception, Cognition and Action crossing in front of Earth and passing behind it. Initial portrait framing cropped the orbit and revealed the title too early. The adjusted camera rolls the orbit into portrait framing and moves up before the sky fades. WebKit showed colored pixels along bright edges. Clamping the color before alpha compositing removed those pixels in repeat captures.

Both engines checked input to skip the opening, direct fragment entry, offscreen suspension and return, live reduced-motion changes, disabled scripts, unavailable WebGL and a failed texture request. Static views retained three labels. The texture atlas and static WebP together occupy 167,050 bytes. Checks used desktop engines with responsive viewports. Neither physical phone performance nor mobile battery usage was measured.

## Continuous homepage sky — 2026-12-17

Compared the opening, mid-pullback and settled frames in Chrome and Playwright WebKit at 1280 × 760 and 390 × 844 in both light and dark themes. Paused the existing background animations for frame comparison. The same sky element retained its dimensions and the same animation objects throughout the pullback (35 on desktop and 34 on phones). The moon label retained the theme text color. Header, copy and robot opacity advanced from zero through intermediate values to one. These checks used responsive browser viewports.

## Foreground camera entrance — 2026-12-17

Compared the resting view before and after grouping the foreground at 11 Chrome viewport sizes from 320 × 568 to 1920 × 1080 with motion reduced. The header, orbit frame, heading, copy, buttons, robot markers and following section retained their original bounds.

In local Chrome and Playwright WebKit, sampled six frames in each theme at 390 × 844 and 1280 × 760. Heading, actions, robots and header shared a magnification of 1.354 at 1.35 seconds, 1.130 at 1.60 seconds and 1.039 at 1.85 seconds before settling at 1. Foreground opacity rose from 0.22 to 0.94 across those samples. The same background animations persisted without horizontal overflow. Reviewed early frames and adjusted the approach and edge fade to shorten the time spent with clipped text.

Both engines resized from phone to desktop during the entrance. Skipping or enabling reduced motion restored the normal canvas size, cleared transforms and masks and left the theme control usable. Repeated the 17 robot layouts, Robotics navigation, offscreen pause, motion preference and script and graphics fallback checks. Chrome also recovered from simulated robot context loss. Tests used responsive desktop browsers without a physical phone.
