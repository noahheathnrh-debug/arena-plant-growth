import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Lab } from './components/Lab';
import { StageController } from './model/controller';
import { ACTIONS, IDS, OBJECTIVES, PARAMETER_META, assetMetadata, validateSetup, type Setup, type StageHandle } from './model/plant';
import { ENTITIES, EVIDENCE } from './data/experiences';
import { ORGAN_RECIPES } from './model/recipes';
import './index.css'; import './extra.css'; import './stage.css'; import './unified.css';
export type { Setup, StageHandle, StageEvent, Parameters, PlantGraph, PlantNode, Action } from './model/plant';
export { getGraph, validateGraph, validateSetup, growthFactor, bend, seededRandom, checkObjective } from './model/plant';
export const manifest = { schemaVersion: 1, prefix: 'lt.plant.growth', interactives: IDS, entities: ENTITIES, evidence: EVIDENCE, actions: ACTIONS, parameters: PARAMETER_META, objectives: Object.fromEntries(Object.entries(OBJECTIVES).map(([id, value]) => [id, { responseSchema: value.responseSchema }])), assets: [assetMetadata()], recipes: ORGAN_RECIPES, implementation: 'working-local-procedural', runtime: ['React 19', 'Three.js', '@react-three/fiber', '@react-three/drei'], limitations: ['Illustrative time; no agronomic prediction', 'No detailed vascular physiology', 'No measured geometry', 'Live evolving snapshots not supported; setup restores initial state'] };
export async function mountStage(container: HTMLElement, setup: Setup, options?: { ui?: 'none' | 'minimal' | 'standalone' }): Promise<StageHandle> {
  if (!container || typeof container.appendChild !== 'function') throw new Error('mountStage requires a container element.');
  const valid = validateSetup(setup); const ui = options?.ui || 'standalone'; const controller = new StageController(ui === 'none' && valid.presentation?.labels === undefined ? { ...valid, presentation: { ...valid.presentation, labels: false } } : valid); const root = createRoot(container); container.classList.add('mnemo-stage-host'); flushSync(() => root.render(<Lab controller={controller} ui={ui} />)); let disposed = false;
  return { getSetup: () => controller.getSetup(), applySetup: async setup => controller.applySetup(setup), reset: () => controller.reset(), dispatch: action => controller.dispatch(action), checkResponse: (objectiveId, response) => controller.dispatch({ type: 'checkResponse', payload: { objectiveId, response } }), subscribe: listener => controller.subscribe(listener), dispose: () => { if (disposed) return; disposed = true; controller.dispose(); root.unmount(); container.replaceChildren(); container.classList.remove('mnemo-stage-host'); } };
}
