# Graphics & Game Jam portfolio

An English, local-first Astro portfolio covering graphics coursework and two Game Jam projects. `/` and `/design/` share the game-first version: two Game Jam projects, then three CG studies. `/ta/` is the graphics-first version: three CG studies, then two Game Jam projects. Both versions share project data and detail routes under `/projects/`.

## Run locally

Requires Node.js 22.18+ and npm. The optional Astro font-discovery dependency is pinned to `unifont` 0.7.4 to retain compatibility with the installed Node version; the site itself uses system fonts.

```sh
npm install
npm run dev
```

```sh
npm run check
npm run build
npm run preview
```

## Content and integration

- `src/data/projects.ts`: shared project descriptions, contributions, image captions and attribution.
- `src/components/Portfolio.astro`: shared entry layout with explicit game-first or graphics-first collection order and matching introduction, metadata and navigation state.
- `src/components/Overview.astro`: CG overview, reusable in a larger TA portfolio.
- `src/pages/projects/[slug].astro`: shared detail template.
- `src/styles/global.css`: responsive styling.
- `public/images/`: selected graphics captures and Game Jam team artwork/screenshots.
- `public/videos/`: web-encoded Game Jam gameplay recordings.

The CG section and the first two Game Jam projects are implemented. The Developer collection, HCI and other project sections remain future work. No placeholder contact links or unfinished project cards are published.

## Game Jam section

- `/design/`: Game Jam overview, ordered explicitly in `src/data/gameJams.ts`.
- `/projects/loop-of-seasons/`: Loop of Seasons: Magic Seed.
- `/projects/cram-cheat/`: Cram & Cheat.
- Each detail page includes the game premise, confirmed personal contributions, team images, keyboard controls, credits and an external **Play on itch.io** link that opens a new tab.
- Detail-page hero media are click-to-play videos with cover posters, native playback controls and `preload="none"`. Loop of Seasons uses `../视频/loopedit.mp4` (5:44.5); Cram & Cheat uses `../视频/cc.mp4` (11:23.4). Web copies retain those filenames and use H.264/AAC MP4 with fast-start metadata. Loop remains 1080p/30fps (x264 CRF 25, 46.9 MB). Cram & Cheat is 720p/30fps (NVENC VBR, 900 kb/s video target and 96 kb/s audio, 87.4 MB); its complete 11:23.4 duration is retained. Source recordings are kept unchanged. The previous 388.3 MB web encode is backed up outside this repository at `../tmp/portfolio-media-review/cc-web-1080p-original.mp4`.
- Cram & Cheat's gallery also includes the supplied `../视频/cc1.png` and `cc2.png`, with image enlargement support.
- Both public pages list HTML5 browser versions. The portfolio links to those hosted releases; it does not embed or re-host game builds. Mobile visitors can read the portfolio; playing requires a keyboard and is best on desktop.
- The third Game Jam is intentionally excluded at the user's request for this iteration.
- Team artwork and the original gameplay images in `public/images/game-jams/` come from the corresponding public game pages; the two additional Cram & Cheat screenshots were supplied locally. These are team materials, not personal art claims. Sources: [Loop of Seasons](https://mortyjia.itch.io/loop-of-seasons-magic-seed), [Cram & Cheat](https://fubar0084.itch.io/cram-cheat).
- Contributions are based on the confirmed records in `../resume-materials/`. Jam entries and later public releases are distinguished; unconfirmed implementation details and rankings are omitted.

Validation for this iteration: Astro check reports zero errors, warnings or hints; root and `/portfolio/` subpath builds each generate eight pages. Static validation checks internal links, anchors, image paths, alt text and external-link attributes. Desktop/mobile visual inspection and actual browser-game startup remain unverified: the in-app browser could not reach the local server and native Chrome control was denied by the environment. No gameplay-completion claim is made.

Set `BASE_PATH=/repository-name/` when building for a GitHub Pages repository subpath. The default is `/`. Asset and project links use Astro's base URL. Build output is in `dist/`.

For direct local-file review, run `node scripts/export-review.mjs` after a default-root build. Open `review-html/design/index.html`; the export rewrites navigation, image, video and poster links to relative paths. Keep the whole `review-html/` directory together.

## Publication boundary

The supplied course policy allows portfolio screen captures and videos and requires assignment source code to remain private during and after the semester. This website includes graphics screenshots, Game Jam media and original descriptive portfolio text. It contains no coursework Java source, assignment PDFs, tests, scene files or project archives. Keep those files out of this repository and its deployment output.

The CG section describes assigned algorithm implementations, with the course framework and provided assets credited. No independent benchmark, test-pass claim, original Marching Cubes implementation or original bunny-model authorship is asserted. Mesh images are individual outputs rather than controlled comparisons. Optional original-object extra credit is excluded.

## Follow-up media improvements

- Re-capture with the viewer's debug text disabled, while retaining original screenshots privately.
- Record a short implicit morph / deformation video.
- Capture original, noisy and smoothed versions with identical cameras for a controlled mesh comparison.
- If reporting BVH speed-up, measure matched settings and document hardware, resolution and repeated runs first.

These improvements are not represented as existing results.

## Game AI preparation (2026-12-12)

The local `/game-ai/` page presents Grid Navigation (38.4 s), Search Algorithms on a Grid (63.8 s), Path Network Navigation (38.6 s), and NavMesh & Portal Midpoints (32.8 s). `src/data/gameAI.ts` holds the clip descriptions; web videos and posters are under `public/videos/game-ai/` and `public/images/game-ai/`. Sources are `../视频/GameAI/寻路/GridMain.mp4`, `不同算法演示.mp4`, `PathNetwork的演示.mp4`, and `NavMesh的演示.mp4`. Full-duration 1080p/30 fps H.264/AAC web copies use CRF 24 and fast-start metadata. The originals are unchanged. Search-mode demonstrations are distinguished from personal algorithm implementations. NavMesh graph nodes use shared-edge (portal) midpoints; the page explains the resulting potential detours and angular routes.

Prediction and behavior studies now have separate detail pages at `/game-ai/ballistic-prediction/` and `/game-ai/dodgeball-ai/`, linked from the Game AI overview. Their descriptions and contribution text are in `src/data/gameAIStudies.ts`, rendered by `src/pages/game-ai/[slug].astro`. The clips come from `../视频/GameAI/状态机/弹道预测.mp4` (73.483333 s) and `躲避球.mp4` (63.883333 s). Full-duration web copies follow the same encoding settings as the navigation clips. The single recorded win against Glass Joe is distinguished from a general win-rate claim. Framework assets, simulation and base FSM are credited separately from personal algorithm and behavior contributions.

Review notes are in `../tmp/portfolio-media-review/game-ai-review.md`. Current work is prepared locally; no deployment was performed for these additions.

## Character animation (2026-12-12)

`/character-animation/` presents three CS6457 Video Game Design recordings in order: Root Motion Locomotion (27.43 s), IK Reaching (19.25 s), and Inside the Blend Tree (22.52 s). Both portfolio entrances include a study card and the shared navigation includes Animation. Clip text lives in `src/data/characterAnimation.ts`.

Sources remain unchanged under `../视频/VGD/`. Web copies are H.264/AAC, 30 fps, CRF 23 with fast-start metadata and full duration retained. Spatial crops focus locomotion on the Game view (1920×884), IK on the Scene view (1548×810), and Blend Tree on the Inspector and animation preview (1920×920). Posters come from the resulting web copies. No assignment code or Unity project files are included.

Review notes and visual contact sheets are under `../tmp/portfolio-media-review/vgd/`. Movement-speed and joystick variation are described from the user's recording context; the footage has no input/weight overlay. Models, animation clips, the base controller and scene assets are credited to the supplied course materials. This addition is prepared locally and has not been deployed.

## CG demonstration reel (2026-12-12)

The graphics overview on both entrances and all three CG detail pages now include the edited 72.63-second reel from `../视频/CG/CG视频.mp4`. Chapter buttons jump to Ray Tracing (0:00), Mesh Processing (0:16.033) and Implicit Surfaces (0:46.2); detail pages begin at their corresponding chapter. Existing still-image galleries remain available. Shared media data and player markup are in `src/data/graphicsReel.ts` and `src/components/GraphicsReel.astro`.

The original is unchanged. `public/videos/graphics/graphics-reel.mp4` is a full-duration 1080p/30 fps H.264/AAC copy (CRF 23, fast start), reduced from 55,765,158 to 7,916,173 bytes. Posters are extracted from the web copy. The implicit-surface section briefly includes the recording notification already present in the edit. Footage is presented as a demonstration, with no real-time performance or benchmark claim. Review notes: `../tmp/portfolio-media-review/cg/review.md`. This addition is prepared locally; it has not been deployed.

## Hosting status

The portfolio is hosted on GitHub Pages at https://pengzhiwang084.github.io/cg-portfolio/. `/` and `/design/` are the game-first entrances; `/ta/` is graphics-first. The deployment workflow does not run on push: dispatch `deploy.yml` after pushing the intended revision. It computes the repository base path automatically, including root user/organization Pages repositories. The repository contains website code and presentation media; coursework source and project files remain private.

The design uses system fonts; no remote font, tracking or analytics requests are required.
