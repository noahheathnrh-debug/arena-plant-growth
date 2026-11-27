# Plant Growth, Development & Reproduction — Arena import

This is Project 04, a standalone interactive 3D plant biology lab. It covers germination, meristems and branching, tropisms, flower and fruit development, and plant life cycles. The recovered work also adds botanical anatomy views and a simplified plant physiology model.

## Import into Arena

Clone the default branch and use the project at the repository root. Run `npm ci` and `npm run dev`. Use this project as the starting point and preserve the existing scenes, controls, scientific models, stable IDs and host adapter when making a 1:1 copy.

The owner explicitly permits and encourages Arena to copy, adapt and reuse the project content they own, including the code, design, data and assets. Keep any third-party attribution and licence notices.

## Recovery status

This checkpoint was reconstructed from the failed Arena generation and its prior plant-growth export. [Recovery notes](RECOVERY_NOTES.md) and the [replay log](RECOVERY_REPLAY_LOG.txt) describe what was recovered. The baseline README below is retained for reference. Its test results, screenshots and manifest describe the earlier export and may not reflect this checkpoint.

The import branch removes one duplicate declaration in `BotanicalGeometry.tsx` that blocked the build. The original ZIP preserves the recovered checkpoint exactly.

Local verification of this branch passed the production build, TypeScript check and all 37 unit tests. Eight of nine browser tests passed. The standalone browser test reached the Pollination step but timed out waiting for the canvas stage attribute.

[Download the original recovery ZIP](https://github.com/noahheathnrh-debug/arena-plant-growth/releases/download/arena-exports/plant-growth-recovered-failed-generation.zip).

---

# Plant Growth, Development & Reproduction

Standalone MnemoNexus laboratory built with React 19, TypeScript, Vite, Three.js, React Three Fiber and Drei. The five assigned anchors share one renderer-independent developmental graph and one public stage adapter. All original IDs and setup fixtures are preserved.

## Run and verify

- `npm install`
- `npm run dev -- --host 0.0.0.0`
- `npm run build`
- `npm run preview`
- `npx tsc --noEmit`
- `npx tsx --test tests/science.test.ts tests/anchors.test.ts`
- `npx playwright install --with-deps chromium`
- `npx playwright test --workers=1 --reporter=line`

The build, type check, 29 scientific tests and 6 browser tests were run successfully in this environment. Browser tests cover all anchors, keyboard selection, canvas-only/minimal embeds, a host harness, and two simultaneous mounted instances with disposal. The Vite single-file plugin emits `dist/index.html`; fixtures and manifest are copied from `public/`.

## Working interactives

Proposed Area: **Biology → Plant Biology → Growth/Development/Reproduction → Interactive**.

| Tab / Topic / Interactive | Stable ID | Prerequisites | Launch |
| --- | --- | --- | --- |
| Growth / Germination / From seed to seedling | `lt.plant.growth.germination` | Seed vocabulary | `?id=lt.plant.growth.germination` |
| Growth / Meristems / Plant growth & development | `lt.plant.growth.meristems-branching` | Shoot/root distinction | `/` |
| Growth / Responses / Responding to the world | `lt.plant.growth.tropisms` | Directional growth | `?id=lt.plant.growth.tropisms` |
| Reproduction / Flower / The architecture of reproduction | `lt.plant.growth.flower-reproduction` | Pollen/ovule vocabulary | `?id=lt.plant.growth.flower-reproduction` |
| Reproduction / Life histories / A new generation | `lt.plant.growth.life-cycle` | Haploid/diploid | `?id=lt.plant.growth.life-cycle` |

### Germination

Bean and maize share a seed template but differ in reserve organisation and emergence strategy. Bean has two cotyledons and epigeal emergence; maize has one scutellum, a separate endosperm, coleoptile and coleorhiza. The cutaway exposes testa, embryo, cotyledon/endosperm and radicle. The timeline is dry seed → imbibition → radicle emergence → shoot emergence → true leaves. Water below 15%, dormancy, or temperature outside 10–30°C suppresses the illustrative progression. Light is not imposed as a universal germination requirement. The true-leaf stage adds stable `leaf:1`/`leaf:2` instances and a shoot apex.

### Meristems and branching

The graph contains organism, axes, explicit internodes, nodes, buds, leaves and lateral roots. Branch release adds a branch stem, node, leaf and bud with stable parent/attachment IDs. Bean uses 137.5° spiral phyllotaxis; maize uses a representative 180° alternate arrangement. Organ lengths respond to bounded water/carbon/light/season surrogates. Turgor is a reversible leaf-droop/expansion surrogate and does not change biomass. Disabling growth freezes baseline topology and lengths. The meristem close-up uses instanced cell geometry for division, elongation and differentiation zones; it is tissue-scale evidence-guided geometry, not a cell-cycle prediction. The graph view is computed from actual nodes and edges, not a static diagram.

### Tropisms

The movable 3D light handle and sliders change a local elongation-zone displacement. The base of the stem does not bend; roots do not phototropically bend in this simplified model. Gravity produces opposite qualitative shoot/root responses. Symmetric conditions produce zero directed displacement. Comparison uses the same seed and exportable comparison parameters. Auxin context is qualitative; no concentration or gene-expression prediction is made.

### Flower and reproduction

Arabidopsis representative model: four sepals, four petals, six stamens and a two-carpelled gynoecium. The ovule cutaway exposes a typical Polygonum-type embryo sac: egg, two synergids, central cell with two polar nuclei, and three antipodals. Pollen can be dragged to the stigma or transferred with the accessible button. Compatibility is explicit: incompatible pollen can land but cannot germinate. Stages separate pollination, tube growth, double fertilisation and fruit/seed development. Two sperm are distinct from the pollen grain. Sperm 1 + egg gives a 2n zygote; sperm 2 + central cell gives 3n endosperm in this model. The late stage shows a silique and six representative seeds. Tube travel and fertilisation motion are illustrative, not measured. The exploded layer separates whorls; focus/isolate reveals the embryo sac.

### Life cycle

A synchronised six-phase graph reuses the seed, plant and flower scenes for angiosperms. Fern, moss and gymnosperm comparisons expose spores, gametophytes, sporophytes, sori/capsules and cones. The 2D cycle is a synchronised aid, not an independent simulation. Ploidy and meiosis/fertilisation transitions are explicit. Fern and moss gametophytes are haploid; moss sporophytes are dependent; gymnosperm seeds are not enclosed in ovary-derived fruit.

## Shared architecture and contract

- `src/model/plant.ts`: pure state, validation, deterministic graph, growth factors, local bending and objectives.
- `src/model/reproduction.ts`: reproductive graph, embryo-sac cells and fertilisation products.
- `src/model/life.ts`: synchronised generation-stage graphs.
- `src/model/geometry.ts`: serialisable leaf/vein/seed recipes.
- `src/model/recipes.ts`: exportable organ recipes, anchors, axes and fidelity metadata.
- `src/components/PlantGeometry.tsx`: replaceable procedural plant/leaf/root/meristem adapter.
- `src/components/SeedGeometry.tsx`, `FlowerGeometry.tsx`, `LifeGeometry.tsx`: shared organ templates.
- `src/model/controller.ts`: authoritative state, actions, semantic events and playback.
- `src/stage.tsx`: public `mountStage` adapter and manifest.
- `src/components/HostHarness.tsx`: runnable host harness at `/?harness=1`.

`mountStage(container, setup, options?)` returns a Promise of a ready `StageHandle`: `getSetup`, `applySetup`, `reset`, `dispatch`, `subscribe`, `dispose`, and optional `checkResponse`. `ui: 'none'` renders only the canvas; labels default off unless explicitly enabled. `ui: 'minimal'` retains controls without navigation. `ui: 'standalone'` is the full laboratory. The standalone app and harness both call this entry point. Containers resize independently; multiple instances are supported. Disposal stops timers, clears listeners and unmounts the canvas/GPU resources. No global singleton is used. Live evolving snapshots are not supported: applying a setup restores its defined initial state deterministically.

Actions: `select`, `focus`, `isolate`, `setParameter`, `play`, `pause`, `step`, `seek`, `resetView`, `setLayer`, `setInteractive`, `setView`, `checkResponse`, `export`, `setSeed`, `transferPollen`, `pollinate`, `advanceReproduction`, `setCameraPreset`, `setSpeed`. `setParameter` uses `{key,value}`; `seek` uses an integer day; `setLayer` uses `{key,value:boolean}`. Unsupported actions and invalid entity IDs reject and emit `invalidAction`. Selection/change/observation events carry stable IDs and serialisable payloads.

## Parameters and units

`day`: illustrative integer 0–42. `water`: 0–100% availability surrogate. `temperature`: 5–35°C. `light`: 0–100% availability surrogate. `lightDirection`: −90…90°. `gravity`: −180…180°. `carbon`: relative 0–1 aggregate host input. `turgor`: 0–100% reversible hydration surrogate. `apicalDominance`, `growthEnabled`, `dormancy`, `compatible`: boolean. `baselineDay`: 0–42. `baselineDominance`: boolean snapshot of dominance when growth is paused. `species`: bean/maize. `reproductionStage`: 0–4. `lifeType`: angiosperm/fern/moss/gymnosperm. `season`: spring/summer/autumn/winter. `quality`: high/balanced/low. `compareWater`, `compareDirection`, `compareLife`, `compareStage` are exportable comparison conditions. Seed: integer 0…2147483647. Unknown parameters and unsupported combinations reject explicitly.

Lengths are illustrative scene units; one scene unit is an illustrative 10 cm, not measured. Biomass is summed organ length, not mass. Growth factor is `(water/100) × temperatureFactor × (0.4 + light/166.67) × carbon × seasonalFactor`; temperatureFactor is 1 in 10–30°C and 0.35 outside; seasonalFactor is 1 in spring/summer, 0.65 autumn and 0.2 winter. These are bounded qualitative surrogates, not agronomic or gene-expression predictions. Y is up, roots extend −Y, pivot is the soil surface. Asset metadata records recipe, anchors, orientation, source, fidelity and licence.

## Setup fixtures and objectives

All six existing fixtures remain importable and reopenable: `public/setups/germination.json`, `meristems-branching.json`, `tropisms.json`, `flower-reproduction.json`, `life-cycle.json`, and `fixed-identification.json`. The fixed fixture hides labels/controls and checks `identify-meristem` separately. Responses: `shoot:apex`; germination order `['imbibition','radicle','shoot','true-leaves']`; double fertilisation `endosperm`; tropism prediction `toward-light`; sporophyte ploidy `diploid`. No grading database or hidden tracking exists. Standalone sessions persist locally; host instances do not depend on localStorage.

## Evidence and limitations

Geometry is locally authored and evidence-guided, not a measured scan or licensed dataset. Motion is illustrative bounded developmental behaviour. No proprietary mesh or external repository code is copied. Bean/maize are representative models; floral counts follow Arabidopsis. The embryo sac is a typical Polygonum-type model; variation is acknowledged. Fern/moss/gymnosperm geometry is schematic. Detailed mature anatomy/vascular physiology belongs to Project 03; molecular photosynthesis and receptor mechanisms belong to Molecular & Cellular Dynamics.

- OpenStax Biology 2e, 30.3 Roots: https://openstax.org/books/biology-2e/pages/30-3-roots
- OpenStax reproductive development / embryo sac: https://courses.lumenlearning.com/suny-osbiology2e/chapter/reproductive-development-and-structure/
- OpenStax pollination and fertilisation: https://openstax.org/books/biology-2e/pages/32-2-pollination-and-fertilization
- OpenStax germination and double fertilisation: https://ohiolink.oercommons.org/courseware/lesson/1640/overview
- Álvarez-Buylla et al., Flower Development, The Arabidopsis Book (2010): https://bioone.org/journals/the-arabidopsis-book/volume-2010/issue-8/tab.0127/Flower-Development/10.1199/tab.0127.full

Unsupported extended targets remain explicitly out of scope: thigmotropism, hydrotropism, nastic movement, photoperiod/vernalisation controllers, quantitative hormone models, grafting/regeneration and species-specific dispersal simulations. No measured/licensed 3D dataset was available; the local geometry adapter is replaceable by Project 03. Leaf bump and soil textures are locally generated, not external assets.
