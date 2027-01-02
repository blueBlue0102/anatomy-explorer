# Anatomy Explorer

An interactive 3D human anatomy viewer that runs in the browser. It is built on a realistic, scan-derived
model of the human body: 2,500+ named structures across skin, muscles, arteries, veins, nerves, organs and
the skeleton. You can peel back layers, slice the body open, pull it apart, search for any structure, read
about it, and quiz yourself. A library of 870+ gym exercises shows exactly which muscles each movement works,
and a workout builder shows which muscles a whole session trains and which it misses.

Forked from [ArianArsenal/anatomy-explorer](https://github.com/ArianArsenal/anatomy-explorer).

![All layers](docs/screenshots/all-layers.png)

## Features

- **Realistic anatomy.** It uses the [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) model,
  which comes from the [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/) scan dataset. The shapes
  are real anatomy, not hand-made approximations.
- **7 layers.** Skin, muscles, arteries, veins, nervous system, organs and skeleton. Each layer can be shown,
  hidden or faded with its own opacity slider.
- **Presets.** One click gives you *All layers*, *Skin*, *Muscles*, *Skeleton*, *Circulation*, *Nervous*,
  *Organs* or *X-ray*.
- **2,500+ named parts.** Hover to see a name, and click to select a part. Left and right sides are told apart
  (for example *Left short head of biceps brachii*).
- **Info panel.** Shows each part's body system and a short description, with **Focus** (fly the camera to it)
  and **Isolate** (hide everything else). For about 80 main muscles it also lists the **action**, plus
  **origin, insertion and nerve** on demand, and links to the exercises that train that muscle.
- **Search.** Instant search across all structures, with keyboard navigation. Group names and common aliases
  (*hip flexors*, *quads*, *髖屈肌*) find every muscle in the group.
- **Muscle groups.** 33 groups such as the hip flexors or the rotator cuff. Pick one in the search or in the info
  panel to see its muscles on the skeleton, coloured by whether they are main movers, assist, or act with only
  some of their fibres. Every member states its [sources](docs/muscle-tags.md).
- **Exercise library.** 876 exercises with photos, equipment and step-by-step instructions. Search by tag
  ("dumbbell chest", "bar squat") or filter by body part and equipment. Selecting one highlights its primary
  and secondary muscles on the body. Star favourites, and see recently opened exercises.
- **Workout builder.** Save workouts with sets per exercise. A heatmap colours every muscle group by how much
  the workout trains it and lists the groups it misses.
- **Cross-sections.** Cut the body along the coronal, sagittal or axial plane and slide the cut through it.
- **Exploded view.** A slider pulls every part away from the body's centre, with outer layers moving furthest.
- **Quiz mode.** "Find the ___" questions over all visible layers or a single layer, or "Which muscle does
  this exercise mainly work?", with hints, skips, score and streaks.
- **Shareable links.** The address bar always describes the current view (camera, layers, selection, slice,
  explode, exercise, workout or muscle group), so copying the link reopens exactly what you see.
- **Language menu.** 繁體中文 (Traditional Chinese, the default) or English, under the globe button at the top of
  the sidebar. The interface, part names, descriptions and exercises are all in Chinese.
- **Studio rendering.** Physically based tissue materials (wet muscle, glossy cartilage, matte bone), lighting
  from a photographic HDR environment, and soft contact shadows.

## Screenshots

### Layers

| Skin | Muscles |
| :---: | :---: |
| ![Skin](docs/screenshots/skin.png) | ![Muscles](docs/screenshots/muscles.png) |
| **Skeleton** | **Circulation** |
| ![Skeleton](docs/screenshots/skeleton.png) | ![Circulation](docs/screenshots/circulation.png) |
| **Nervous system** | **X-ray** |
| ![Nervous system](docs/screenshots/nervous.png) | ![X-ray](docs/screenshots/x-ray.png) |

### Close-ups

| Organs | Muscles |
| :---: | :---: |
| ![Organs](docs/screenshots/organs.png) | ![Muscle close-up](docs/screenshots/muscles-closeup.png) |
| **Brain & cranial nerves** | **Face** |
| ![Brain](docs/screenshots/brain.png) | ![Face](docs/screenshots/face.png) |

### Interaction

| Hover to identify | Search & info panel |
| :---: | :---: |
| ![Hover tooltip](docs/screenshots/hover.png) | ![Search and info panel](docs/screenshots/search-info.png) |
| **Isolate a structure** | **Quiz with hint** |
| ![Isolate](docs/screenshots/isolate.png) | ![Quiz](docs/screenshots/quiz.png) |
| **Muscle facts: action, origin, insertion, nerve** | **Exercise quiz: "Which muscle does this work?"** |
| ![Muscle info card](docs/screenshots/muscle-info.png) | ![Exercise quiz](docs/screenshots/exercise-quiz.png) |

### Cross-sections and exploded view

Use **Cross-section** in the sidebar's View section to cut the body, then drag the slider to move the cut and
**⇄ Flip** to keep the other half. The camera turns to face the cut, and cut tissue is drawn solid.
**Exploded view** pulls the parts apart; picking, focus and the quiz all follow the moved parts.

| Sagittal (left / right) | Axial (top / bottom) |
| :---: | :---: |
| ![Sagittal section](docs/screenshots/slice-sagittal.png) | ![Axial section](docs/screenshots/slice-axial.png) |
| **Coronal (front / back), muscles and skeleton** | **Exploded view** |
| ![Coronal section](docs/screenshots/slice-coronal.png) | ![Exploded view](docs/screenshots/exploded.png) |

## Exercise library

Open the **🏋 Exercises** panel on the right (it starts open on wide screens).

- **Search with any mix of tags:** exercise name, equipment (`dumbbell`, `barbell`, `bar`, `cable`,
  `kettlebell`…), muscle (`chest`, `hamstrings`…), level (`beginner`) or movement (`push`, `pull`).
  All words must match, and exercises with those words in their name come first. English words match from their
  start, so `rdl` does not find *hurdle*.
- **Gym abbreviations** such as `RDL` work too. To add one, add a line to `src/data/exerciseAliases.js`
  and run `npm run check-aliases`.
- **Filter** by body part (Chest, Back, Shoulders, Arms, Core, Legs, Neck) and by equipment.
- **Select an exercise** to see:
  - its start and end photos, which alternate like a short animation;
  - level and type tags;
  - its primary and secondary muscles;
  - numbered instructions.
- **On the body:**
  - Primary muscles glow **red-orange**, secondary muscles **yellow**, and the rest turn neutral grey.
  - The camera turns to the front or back, whichever side the target muscles are on.
  - Click a muscle chip to zoom to that muscle.
  - When the target lies under other muscles (for example the erector spinae under the lats in a deadlift),
    the covering muscles are hidden while it is selected.
- **⚙ Settings:** hide the photos, animation, tags, muscle list, instructions or list thumbnails to keep the
  panel uncluttered. Your choices are saved in the browser.
- **From the body to exercises:** click a muscle, then **Exercises for biceps →** in the info card. The library
  is filtered to that muscle group, with exercises that mainly target it listed first.
- **Favourites and recents:** star exercises with ☆ to keep them in the **Favourites** tab. The last 12
  exercises you opened appear at the top of the library.

### Workouts

Add exercises with **+** (in the list or the detail view), then open the **Workout** tab.

- Change the number of sets, drag rows to reorder them, and keep several named workouts (new, duplicate,
  delete). Workouts are saved in the browser.
- **🔥 Show heatmap on the body** colours each muscle group from yellow (light) to deep red (heavy). Groups the
  workout doesn't train turn blue. A primary muscle counts each set fully, a secondary muscle counts half.
- Below the list, every trained group is ranked by sets. Click **Not trained** groups to find exercises for
  them.

Exercise data comes from [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain) and ships
with the app. The photos are not included, because their copyright is unclear. The app uses a local copy in
`public/exercises/` (ignored by git) if there is one, and otherwise loads them from that repository.

| Browse by body part | Search by tags |
| :---: | :---: |
| ![Exercise list](docs/screenshots/exercises-list.png) | ![Search "dumbbell chest"](docs/screenshots/exercises-search.png) |
| **Bench press: chest primary, shoulders and triceps secondary** | **Deadlift: covering muscles hidden to show the erector spinae** |
| ![Bench press](docs/screenshots/exercise-bench-press.png) | ![Deadlift](docs/screenshots/exercise-deadlift.png) |
| **Customisable detail view** | **Click a muscle to find exercises for it** |
| ![Exercise settings](docs/screenshots/exercise-settings.png) | ![Muscle to exercises](docs/screenshots/muscle-to-exercises.png) |
| **Workout heatmap (front)** | **Workout heatmap (back)** |
| ![Workout heatmap](docs/screenshots/workout-heatmap.png) | ![Workout heatmap, back](docs/screenshots/workout-heatmap-back.png) |

## Controls

| Action | How |
| --- | --- |
| Rotate | Left-drag |
| Zoom | Scroll wheel (eased smoothly) |
| Pan | Right-drag |
| Identify a part | Hover over it |
| Select a part | Click it |
| Focus the selected part | Double-click, **F**, or the **Focus** button |
| Leave isolation / clear selection | **Esc** |
| Show only one layer | Double-click the layer name |
| Camera presets | **Front**, **Back**, **Left**, **Right**, **Reset** |
| Exercise library | **🏋 Exercises** button (top right) |
| Cross-section / explode | **Cross-section** buttons and **Exploded view** slider under View |
| Share the current view | **🔗 Copy link to this view**, or copy the address bar |

## Getting started

You need [Node.js](https://nodejs.org/) 20.19 or newer.

```bash
git clone https://github.com/blueBlue0102/anatomy-explorer.git
cd anatomy-explorer
npm install
npm run dev
```

Then open the URL that Vite prints (usually http://localhost:5173).

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Makes a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run models -- <rawDir>` | Re-optimizes the 3D model from a raw Blender export (see below) |
| `npm run fix-model` | Removes body hair and fixes inside-out parts in the optimized model |
| `npm run exercises` | Re-downloads the exercise list from free-exercise-db into `public/data/` and `src/i18n/en/` |
| `npm run part-names` | Rewrites the English part names in `src/i18n/en/` after the model files change |
| `npm run terms` | Downloads the official glossaries that the Chinese translations cite into `.terms/` (git-ignored) |
| `npm run check-i18n` | Checks the source comment of every Chinese text |
| `npm run check-tags` | Checks that every muscle in the searchable muscle groups is a model part and states its sources |
| `npm run check-aliases` | Checks that every exercise with a search alias exists |

## Project structure

```
├── index.html               App shell (sidebar, quiz bar, info panel, exercise panel)
├── public/
│   ├── models/              One compressed GLB per layer (~15 MB total)
│   ├── data/exercises.json  876 exercises (free-exercise-db)
│   └── env/                 Studio HDR environment map
├── src/
│   ├── main.js              Entry point: wires UI modules and loads the model
│   ├── app.js               Central state: layers, selection, isolation, highlights, slice, explode
│   ├── scene.js             Renderer, camera, lighting, on-demand render loop
│   ├── body/
│   │   ├── loadBody.js      Loads the layer GLBs and packs ~2,500 parts into ~40 BatchedMeshes
│   │   └── materials.js     Tissue materials (bone, muscle, skin, liver, …) and the slice plane
│   ├── i18n/
│   │   ├── index.js         Current language, text lookup and page translation
│   │   ├── en/              English text (source)
│   │   └── zh-TW/           Traditional Chinese text: the same files
│   ├── data/
│   │   ├── partId.js        Model part name → id and side
│   │   ├── structures.js    Curated structures, their body systems and name aliases
│   │   ├── muscleInfo.js    Which model parts are the ~80 main muscles
│   │   ├── muscleTags.js    Muscle groups such as the hip flexors, with the sources of each member
│   │   ├── partSearch.js    Finds parts by name, body system or muscle group
│   │   ├── exercises.js     Loads the exercise library (shared by the panel, quiz and links)
│   │   ├── exerciseAliases.js  Gym abbreviations and other names that the exercise search finds
│   │   ├── wordMatch.js     How the words of an exercise search match
│   │   └── exerciseMuscles.js  Exercise muscle groups ↔ body regions and model parts
│   └── ui/                  Layers, picking, search, info panel, muscle groups, quiz, exercise panel,
│                            view tools (slice / explode), share links and language menu
├── tools/                   Model conversion pipeline (Blender + gltf-transform)
└── docs/
    ├── muscle-tags.md       Rules and sources of the muscle groups
    └── screenshots/         Images used in this README
```

## Translations

Each language has a folder in `src/i18n/`. English (`en/`) is the source, and the files in `zh-TW/` have the same
names and keys (`steps` is `.js` there, because JSON cannot hold comments). A translation only changes what is displayed.
Ids, filters, saved data and links are the same in every language, and search matches both languages.
Anything without a translation is shown in English, so tables can be filled in bit by bit.

| Text | English | Chinese | Key |
| --- | --- | --- | --- |
| Interface | `en/ui.js` | `zh-TW/ui.js` | Text key, such as `quiz.start` |
| Layers, presets, systems, muscle groups, equipment, … | `en/labels.js` | `zh-TW/labels.js` | Kind, then the value the code uses |
| Curated names and descriptions | `en/structures.js` | `zh-TW/structures.js` | Id in `src/data/structures.js` |
| Origin, insertion, action, nerve | `en/muscles.js` | `zh-TW/muscles.js` | Key in `src/data/muscleInfo.js` |
| Names and aliases of muscle groups | `en/tags.js` | `zh-TW/tags.js` | Id in `src/data/muscleTags.js` |
| Names of the 3D parts | `en/parts.js` (generated) | `zh-TW/parts.js` | Part id, such as `femur` |
| Exercise names | `en/exercises.js` (generated) | `zh-TW/exercises.js` | Exercise id |
| Exercise instructions | `en/steps.json` (generated) | `zh-TW/steps.js` | Exercise id → list of steps, one per English step |

- In code, use `t('key', { name })` for interface text and `label(kind, value)` for fixed values. Write whole
  sentences with `{placeholders}` rather than joining pieces, so a language can change the word order.
- In `index.html`, leave the element empty and put the key in `data-i18n` (or `data-i18n-title`, `-label`,
  `-placeholder`, `-rich`). The text goes in `en/ui.js` and is filled in at startup.
- To add a language, add it to `LANGUAGES`, `LOADERS` and `STEP_LOADERS` in `src/i18n/index.js` and copy the
  `zh-TW` folder.

### Sources of the Chinese text

Every Chinese text has a comment that says where it comes from, on the same line or on the line above it. Run
`npm run terms` once, then `npm run check-i18n` after each change.

```js
tibia: '脛骨', // [A] 醫學名詞 20771670 "tibia"
trapezium_bone: '大多角骨', // [A] 醫學名詞 20771998 "trapezium bone"（原文：斜方骨；大多角骨）
platysma: '頸闊肌', // [AI] 官方作「闊肌(頸)」（人體解剖學 3172606 "Platysma"）；常見說法是「頸闊肌」，一看就知道在脖子
```

A citation is the glossary, the id of the entry and its English name. `（原文：…）` gives the official Chinese when
it differs from the text.

| Grade | Meaning | Comment |
| --- | --- | --- |
| `[A]` | The official term | One citation |
| `[B]` | Built from official terms, plus ordinals or vertebra levels | Citations joined by ` + ` |
| `[T]` | Our own translation of a sentence, with the terms used in `parts.js` | Nothing, or `說明：<why>` |
| `[AI]` | Wording chosen by AI: there is no official term, or it is wrong or uncommon | The reason, with the official term if there is one |
| `[UI]` | Interface wording, only in `ui.js` and `labels.js` | Nothing |

The app helps people who train to recognise their muscles; it is not a textbook. Use the official term when it is
also the common one. Otherwise use the common name, mark it `[AI]` and explain the choice. Add an everyday name in
brackets where it helps: 第二指遠側指骨（食指）.

The glossaries are published by the National Academy for Educational Research (國家教育研究院). In order of preference:
醫學名詞, 人體解剖學, 兩岸醫學名詞 (the Taiwanese terms), 體育名詞 and 體育運動詞庫. They contain some mistakes
(醫學名詞 20754535 calls the external oblique 腹內斜肌, the internal one), so compare entries before
citing one, and use `[AI]` with an explanation where the official entry is wrong.

Descriptions and exercise instructions follow the English text, even where it looks wrong or contradicts itself.

### Language choice

The choice is saved in the browser. Switching reloads the page and keeps the current view, but a running quiz
and the search text are lost.

## How the 3D model is built

The model files in `public/models/` are generated from the Z-Anatomy Blender file in two steps:

1. **`tools/export_zanatomy.py`** runs inside Blender.
   - It sorts every object into one of the 7 layers and gives each one a tissue type (bone, muscle, artery, …).
   - It turns vessel and nerve curves into meshes and merges the skin patches into one smooth surface.
   - It leaves out sheets that would hide the anatomy underneath (fascia, joint capsules, pleura).
2. **`tools/optimize.mjs`** simplifies and compresses each layer with
   [glTF-Transform](https://gltf-transform.dev/) and [meshoptimizer](https://github.com/zeux/meshoptimizer).
   This takes about 7M triangles and 128 MB down to about 1.8M triangles and 15 MB.
3. **`tools/fix_model.mjs`** removes the pubic hair and turns inside-out parts right side out (many mirrored
   left-side parts face inward in the source model, which the cross-section view would show).

Step-by-step instructions are in [`tools/README.md`](tools/README.md).

## Tech stack

- [three.js](https://threejs.org/): WebGL rendering, glTF loading, orbit controls
- [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh): fast mouse picking inside the batched meshes
- [Vite](https://vite.dev/): dev server and bundler
- [Blender](https://www.blender.org/) + [glTF-Transform](https://gltf-transform.dev/): offline model conversion

## Credits & license

- **3D anatomy model:** [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy) by Gauthier Kervyn and
  Marcin Zielinski, licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). It is derived from
  **BodyParts3D**, © The Database Center for Life Science, licensed
  [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/). The converted model files in this
  repository are shared under the same CC BY-SA 4.0 license.
- **Exercises:** [free-exercise-db](https://github.com/yuhonas/free-exercise-db) by yuhonas, released into the
  public domain ([Unlicense](https://unlicense.org/)). This covers the exercise data only. The photos come from
  an earlier project and their copyright is unclear
  ([discussion](https://github.com/yuhonas/free-exercise-db/issues/13)), so they are not included here.
- **Studio lighting:** [studio_small_09](https://polyhaven.com/a/studio_small_09) from Poly Haven, CC0.

See [`CREDITS.md`](CREDITS.md) for details.
