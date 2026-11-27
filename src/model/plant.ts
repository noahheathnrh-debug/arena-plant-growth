import { SPECIES_IDS, profile } from '../data/botanical';
export const PREFIX = 'lt.plant.growth';
export type InteractiveId = `${typeof PREFIX}.${'germination' | 'meristems-branching' | 'tropisms' | 'flower-reproduction' | 'life-cycle' | 'anatomy' | 'physiology' | 'comparative'}`;
export type Species = string;
export type Vec3 = [number, number, number];
export type Parameters = {
  day: number; water: number; temperature: number; light: number; lightDirection: number; gravity: number;
  apicalDominance: boolean; growthEnabled: boolean; baselineDay: number; species: Species;
  reproductionStage: number; lifeType: 'angiosperm' | 'fern' | 'moss' | 'gymnosperm';
  carbon: number; season: 'spring' | 'summer' | 'autumn' | 'winter'; dormancy: boolean; quality: 'high' | 'balanced' | 'low';
  compatible: boolean; turgor: number; baselineDominance: boolean; compareWater: number; compareDirection: number; compareLife: 'angiosperm' | 'fern' | 'moss' | 'gymnosperm'; compareStage: number;
  humidity?:number; wind?:number; salinity?:number; nutrients?:number; co2?:number; photoperiod?:number; flooded?:boolean; viewMode?:'whole'|'stem'|'leaf'|'root'|'wood'|'cell'|'fruit'; transport?:'off'|'water'|'sugar'; clipAngle?:number; section?:number; pruned?:boolean; trapClosed?:boolean; removed?:string[]; compareSpecies?:string; night?:boolean; released?:boolean;
};
export type Setup = { schemaVersion: 1; interactiveId: string; parameters: Record<string, unknown>; presentation?: { labels?: boolean; controls?: boolean; layers?: Record<string, boolean>; cameraPreset?: string }; seed?: number };
export type StageEvent = { type: string; interactiveId: string; entityId?: string; payload?: unknown };
export type Action = { type: string; entityId?: string; payload?: unknown };
export interface StageHandle { getSetup(): Setup; applySetup(setup: Setup): Promise<void>; reset(): void; dispatch(action: Action): unknown; subscribe(listener: (event: StageEvent) => void): () => void; dispose(): void; checkResponse?(objectiveId: string, response: unknown): unknown; }
export const IDS: InteractiveId[] = ['lt.plant.growth.germination', 'lt.plant.growth.meristems-branching', 'lt.plant.growth.tropisms', 'lt.plant.growth.flower-reproduction', 'lt.plant.growth.life-cycle', 'lt.plant.growth.anatomy', 'lt.plant.growth.physiology', 'lt.plant.growth.comparative'];
export const DEFAULTS: Parameters = { day:18,water:65,temperature:22,light:75,lightDirection:0,gravity:0,apicalDominance:true,growthEnabled:true,baselineDay:18,species:'bean',reproductionStage:0,lifeType:'angiosperm',carbon:0.8,season:'spring',dormancy:false,quality:'high',compatible:true,turgor:85,baselineDominance:true,compareWater:25,compareDirection:-60,compareLife:'fern',compareStage:0,humidity:55,wind:15,salinity:0,nutrients:80,co2:420,photoperiod:12,flooded:false,viewMode:'whole',transport:'off',clipAngle:0,section:0,pruned:false,trapClosed:false,removed:[],compareSpecies:'maize',night:false,released:false };
export const LAYERS = ['roots','zones','labels','grid','cutaway','field','exploded','vascular','hairs'];
export const CAMERA_PRESETS = ['perspective','apex','root','seed','flower','ovule','stem','leaf','cell','wood','shoot:apex','root:tip','flower:ovule'];
export const PARAMETER_META = {
 day:{unit:'illustrative day',min:0,max:42,default:18},water:{unit:'% availability surrogate',min:0,max:100,default:65},temperature:{unit:'°C',min:5,max:35,default:22},light:{unit:'% availability surrogate',min:0,max:100,default:75},lightDirection:{unit:'degrees',min:-90,max:90,default:0},gravity:{unit:'degrees',min:-180,max:180,default:0},apicalDominance:{unit:'boolean',default:true},growthEnabled:{unit:'boolean',default:true},baselineDominance:{unit:'boolean',default:true},baselineDay:{unit:'illustrative day',min:0,max:42,default:18},species:{values:SPECIES_IDS,default:'bean'},reproductionStage:{min:0,max:4,default:0},lifeType:{values:['angiosperm','fern','moss','gymnosperm'],default:'angiosperm'},carbon:{unit:'relative 0–1',min:0,max:1,default:0.8},season:{values:['spring','summer','autumn','winter'],default:'spring'},dormancy:{unit:'boolean',default:false},quality:{values:['high','balanced','low'],default:'high'},compatible:{unit:'boolean; representative self-compatible Arabidopsis',default:true},turgor:{unit:'% reversible hydration surrogate',min:0,max:100,default:85},compareWater:{unit:'%',min:0,max:100,default:25},compareDirection:{unit:'degrees',min:-90,max:90,default:-60},compareLife:{values:['angiosperm','fern','moss','gymnosperm'],default:'fern'},compareStage:{min:0,max:4,default:0},compareSpecies:{values:SPECIES_IDS,default:'maize'},humidity:{unit:'%',min:0,max:100,default:55},wind:{unit:'%',min:0,max:100,default:15},salinity:{unit:'% surrogate',min:0,max:100,default:0},nutrients:{unit:'% availability',min:0,max:100,default:80},co2:{unit:'ppm',min:200,max:1000,default:420},photoperiod:{unit:'hours',min:0,max:24,default:12},flooded:{unit:'boolean',default:false},viewMode:{values:['whole','stem','leaf','root','wood','cell','fruit'],default:'whole'},transport:{values:['off','water','sugar'],default:'off'},clipAngle:{unit:'degrees',min:0,max:360,default:0},section:{unit:'fraction',min:0,max:1,default:0},pruned:{unit:'boolean',default:false},trapClosed:{unit:'boolean',default:false},removed:{unit:'array',default:[]},night:{unit:'boolean',default:false},released:{unit:'boolean',default:false}
};
export function validateSetup(setup: Setup): Setup {
  if (!setup || setup.schemaVersion !== 1) throw new Error('Unsupported schemaVersion; expected 1.');
  if (!IDS.includes(setup.interactiveId as InteractiveId)) throw new Error(`Unsupported interactive: ${setup.interactiveId}`);
  if (!setup.parameters || typeof setup.parameters !== 'object' || Array.isArray(setup.parameters)) throw new Error('parameters must be an object.');
  if (setup.seed !== undefined && (!Number.isInteger(setup.seed) || setup.seed < 0 || setup.seed > 2147483647)) throw new Error('seed must be an integer from 0 to 2147483647.');
  const merged = { ...DEFAULTS, ...setup.parameters };
  for (const [key, value] of Object.entries(setup.parameters)) {
    if (!(key in PARAMETER_META)) throw new Error(`Unknown parameter: ${key}`);
    const meta = PARAMETER_META[key as keyof typeof PARAMETER_META];
    if ('values' in meta && !meta.values.includes(value as never)) throw new Error(`Invalid ${key}: ${String(value)}`);
    if ('min' in meta && (typeof value !== 'number' || !Number.isFinite(value) || value < meta.min || value > meta.max)) throw new Error(`${key} must be ${meta.min}–${meta.max} ${'unit' in meta ? meta.unit : ''}`);
    if ('unit' in meta && meta.unit.startsWith('boolean') && typeof value !== 'boolean') throw new Error(`${key} must be boolean.`);
    if (['day', 'baselineDay', 'reproductionStage', 'compareStage'].includes(key) && !Number.isInteger(value)) throw new Error(`${key} must be an integer.`);
    if (key === 'removed' && (!Array.isArray(value) || value.some(v => typeof v !== 'string'))) throw new Error('removed must be an array of entity IDs.');
  }
  if (setup.interactiveId === IDS[3] && merged.compatible === false && merged.reproductionStage >= 2) throw new Error('Incompatible pollen cannot reach tube growth or fertilisation.');
  if (setup.interactiveId === IDS[0] && !['bean','maize'].includes(merged.species)) throw new Error('Germination cutaway is supported for bean and maize representative seeds.');
  if (setup.interactiveId === IDS[0] && merged.species === 'maize' && merged.reproductionStage !== 0) throw new Error('Maize germination does not support a reproduction stage.');
  if (merged.viewMode==='wood' && !profile(merged.species).woody) throw new Error('Secondary-growth section requires a woody species profile.');
  if (merged.viewMode==='fruit' && !['bean','pea','tomato','oak','sunflower','mangrove'].includes(merged.species)) throw new Error('Fruit model is not supported for this specimen.');
  if (merged.transport && merged.transport!=='off' && profile(merged.species).roots==='rhizoid') throw new Error('Moss/liverwort profiles do not have xylem/phloem transport.');
  if (setup.presentation) {
    if (setup.presentation.labels !== undefined && typeof setup.presentation.labels !== 'boolean') throw new Error('presentation.labels must be boolean.');
    if (setup.presentation.controls !== undefined && typeof setup.presentation.controls !== 'boolean') throw new Error('presentation.controls must be boolean.');
    if (setup.presentation.cameraPreset && !CAMERA_PRESETS.includes(setup.presentation.cameraPreset) && !/^(shoot:|root:|leaf:|bud:|branch:|seed:|flower:|zone:|life:)/.test(setup.presentation.cameraPreset)) throw new Error(`Unsupported camera preset: ${setup.presentation.cameraPreset}`);
    if (setup.presentation.layers) for (const [key, value] of Object.entries(setup.presentation.layers)) { if (!LAYERS.includes(key)) throw new Error(`Unsupported layer: ${key}`); if (typeof value !== 'boolean') throw new Error(`Layer ${key} must be boolean.`); }
  }
  return { ...setup, parameters: { ...merged }, seed: setup.seed ?? 42 };
}
export function seededRandom(seed: number) { let x = seed >>> 0; return () => { x = (1664525 * x + 1013904223) >>> 0; return x / 4294967296; }; }
export type PlantNode = { id: string; typeId: string; parentId: string | null; axis: 'shoot' | 'root' | 'organism'; attachmentId: string; position: Vec3; orientation: Vec3; length: number; age: number; stage: string; recipe: string; anchors: Record<string, Vec3>; species: Species; };
export type PlantGraph = { organism: string; species: Species; seed: number; stage: string; nodes: PlantNode[]; biomass: number; effectiveDay: number; };
export const STAGES = ['Seed', 'Germination', 'Vegetative', 'Flowering', 'Reproduction'];
export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export function stageForDay(day: number) { return day < 3 ? 'Seed' : day < 8 ? 'Germination' : day < 28 ? 'Vegetative' : day < 35 ? 'Flowering' : 'Reproduction'; }
export function growthFactor(p: Parameters) { const seasonal = p.season === 'winter' ? 0.2 : p.season === 'autumn' ? 0.65 : 1; return (p.water / 100) * (p.temperature >= 10 && p.temperature <= 30 ? 1 : 0.35) * (0.4 + p.light / 166.67) * p.carbon * seasonal; }
export function effectiveDay(p: Parameters) { return p.growthEnabled ? p.day : p.baselineDay; }
export function growthAllowed(p: Parameters) { return p.growthEnabled && p.water >= 15 && p.temperature >= 10 && p.temperature <= 30; }
export function getGraph(p: Parameters, seed = 42): PlantGraph {
  const day = effectiveDay(p); const topologyDay = p.growthEnabled && (p.water < 15 || p.temperature < 10 || p.temperature > 30) ? 0 : day;
  const pr=profile(p.species); const factor = clamp(growthFactor(p.growthEnabled ? p : DEFAULTS), 0.15, 1.2); const nodes: PlantNode[] = []; const target=pr.habit==='woody'||pr.habit==='conifer'||pr.habit==='mangrove'?18:pr.habit==='grass'?12:pr.habit==='rosette'||pr.habit==='succulent'?10:12; const count = topologyDay < 3 ? 0 : topologyDay < 18 ? 2 : Math.min(target,Math.max(p.species==='bean'?12:target,Math.floor(topologyDay/2.5)+1)); const internode = (pr.height-0.65)/Math.max(1,target)*(0.8+factor*0.2); const height = count ? 0.65+count*internode : 0.25;
  const add = (id: string, typeId: string, parentId: string | null, axis: PlantNode['axis'], position: Vec3, length: number, age = 0, orientation: Vec3 = [0, 0, 0]) => nodes.push({ id, typeId, parentId, axis, attachmentId: parentId || 'organism', position, orientation, length, age, stage: stageForDay(day), recipe: typeId.split(':').pop() || 'organism', anchors: { proximal: position, distal: [position[0] + orientation[0] * length, position[1] + orientation[1] * length, position[2] + orientation[2] * length] }, species: p.species });
  add('organism:bean', 'plant:organism', null, 'organism', [0, 0, 0], 0); add('shoot:main', 'plant:organ:stem', 'organism:bean', 'shoot', [0, 0, 0], height, day, [0, 1, 0]); add('root:primary', 'plant:organ:root', 'organism:bean', 'root', [0, 0, 0], topologyDay < 3 ? 0.3 : 1.8, day, [0, -1, 0]);
  const random = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const y = pr.woody ? 1.3+i*0.19 : pr.habit==='rosette'||pr.habit==='succulent' ? 0.2+i*0.08 : pr.habit==='grass' ? 0.3+i*0.23 : 0.65+i*internode; const angle = (pr.phyllotaxis==='opposite'?i*Math.PI:pr.phyllotaxis==='alternate'?i*Math.PI:i*137.508*Math.PI/180)+random()*0.16; const length = (1.55 + 0.2 * Math.sin(i * 1.5)) * (0.6 + factor * 0.4); const nodeId = `shoot:node:${i + 1}`; const parent = i === 0 ? 'shoot:main' : `shoot:internode:${i}`;
    if (i > 0) add(`shoot:internode:${i}`, 'plant:organ:internode', `shoot:node:${i}`, 'shoot', [0, y - internode, 0], internode, Math.max(0, day - i * 2), [0, 1, 0]);
    add(nodeId, 'plant:organ:node', parent, 'shoot', [0, y, 0], 0, Math.max(0, day - i * 2)); add(`leaf:${i + 1}`, 'plant:organ:leaf', nodeId, 'shoot', [0, y, 0], length, day, [Math.cos(angle), 0.3, Math.sin(angle)]); add(`bud:${i + 1}`, 'plant:organ:bud', nodeId, 'shoot', [0, y + 0.08, 0], 0.12, day, [0, 1, 0]);
    if ((pr.woody || !(p.growthEnabled ? p.apicalDominance : p.baselineDominance)) && i >= 1 && i < count - 1) { const branchId = `branch:${i}`; add(branchId, 'plant:organ:stem', nodeId, 'shoot', [0, y, 0], 1.1 * (0.6 + factor * 0.4), day, [Math.cos(angle + 1), 0.8, Math.sin(angle + 1)]); add(`${branchId}:node:1`, 'plant:organ:node', branchId, 'shoot', [0.55 * Math.cos(angle + 1), y + 0.45, 0.55 * Math.sin(angle + 1)], 0, day); add(`${branchId}:leaf:1`, 'plant:organ:leaf', `${branchId}:node:1`, 'shoot', [0.55 * Math.cos(angle + 1), y + 0.45, 0.55 * Math.sin(angle + 1)], 0.65 * (0.6 + factor * 0.4), day, [Math.cos(angle), 0.3, Math.sin(angle)]); add(`${branchId}:bud:1`, 'plant:organ:bud', `${branchId}:node:1`, 'shoot', [0.55 * Math.cos(angle + 1), y + 0.53, 0.55 * Math.sin(angle + 1)], 0.08, day); }
  }
  const roots = topologyDay < 3 ? 0 : pr.roots==='fibrous'?22:16; for (let i = 0; i < roots; i++) { const a = i * 2.399; add(`root:lateral:${i + 1}`, 'plant:organ:root', 'root:primary', 'root', [0, -0.15 - i * 0.08, 0], (0.6 + i * 0.1) * (0.65 + factor * 0.35), day, [Math.cos(a), -0.35, Math.sin(a)]); }
  add('shoot:apex', 'plant:tissue:meristem', count ? `shoot:node:${count}` : 'shoot:main', 'shoot', [0, height, 0], 0.25, day, [0, 1, 0]); add('root:tip', 'plant:tissue:meristem', 'root:primary', 'root', [0, topologyDay < 3 ? -0.3 : -1.9, 0], 0.2, day, [0, -1, 0]);
  if(['bean','pea'].includes(p.species))add('plant:organ:nodule','plant:organ:nodule','root:primary','root',[0.6,-0.6,0],0.15,day); if(p.species==='venus')add('plant:organ:trap','plant:organ:trap','shoot:main','shoot',[1,0.6,0],0.5,day); if(p.species==='pitcher')add('plant:organ:pitcher','plant:organ:pitcher','shoot:main','shoot',[0.4,1.6,0],0.7,day); if(p.species==='potato')add('plant:organ:tuber','plant:organ:tuber','root:primary','root',[0,-0.6,0],0.6,day); if(p.species==='onion')add('plant:organ:bulb','plant:organ:bulb','shoot:main','shoot',[0,-0.6,0],0.6,day); const active=nodes.filter(n=>!(p.removed||[]).includes(n.id)); const biomass = active.reduce((sum,n)=>sum+(n.typeId==='plant:organism'||n.typeId==='plant:tissue:meristem'||n.typeId==='plant:organ:node'?0:n.length),0); return {organism:'organism:bean',species:p.species,seed,stage:stageForDay(day),nodes:active,biomass:Math.round(biomass*100)/100,effectiveDay:day};
}
export function validateGraph(graph: PlantGraph): string[] {
  const errors: string[] = []; const ids = new Set<string>();
  for (const n of graph.nodes) { if (ids.has(n.id)) errors.push(`Duplicate ID ${n.id}`); ids.add(n.id); if (n.parentId && !graph.nodes.some(p => p.id === n.parentId)) errors.push(`Missing parent ${n.parentId}`); if (n.length < 0 || !Number.isFinite(n.length)) errors.push(`Invalid length ${n.id}`); }
  for (const n of graph.nodes) { let node: PlantNode | undefined = n; const visited = new Set<string>(); while (node?.parentId) { if (visited.has(node.id)) { errors.push(`Cycle at ${n.id}`); break; } visited.add(node.id); node = graph.nodes.find(p => p.id === node?.parentId); } }
  return errors;
}
/** Local elongation-zone displacement, not a rigid rotation. y is signed, Y-up. */
export function bend(p: Parameters, y: number, isRoot = false): number {
  const d = Math.sin(p.lightDirection * Math.PI / 180); const zone = isRoot ? clamp((-y - 0.8) / 1.1) : clamp((y - 1.6) / 1.8);
  const photo = isRoot ? 0 : d * (p.light / 100) * 0.75 * zone;
  const grav = Math.sin(p.gravity * Math.PI / 180) * (isRoot ? 0.55 : -0.55) * zone;
  return (photo + grav) * (p.growthEnabled ? 1 : 0);
}
export const GERMINATION_DAYS = [0, 3, 6, 9, 13];
export function germinationStage(p: Parameters): number { if (p.dormancy || p.water < 15 || p.temperature < 10 || p.temperature > 30) return 0; const day = effectiveDay(p); return GERMINATION_DAYS.reduce((stage, boundary, i) => day >= boundary ? i : stage, 0); }
export function germinationProgress(p: Parameters): number { const stage = germinationStage(p); if (stage === 0 || stage === 4) return stage === 4 ? 1 : 0; const start = GERMINATION_DAYS[stage], end = GERMINATION_DAYS[stage + 1]; return clamp((effectiveDay(p) - start) / (end - start)); }
export function reproductionEvents(stage: number) { return [
  { title: 'A flower, ready for pollen', text: 'Four petals, six stamens and a two-carpelled gynoecium: the Arabidopsis representative model.' },
  { title: 'Pollination', text: 'Compatible pollen lands on the stigma. Transfer is not fertilisation; the tube has not yet reached an ovule.' },
  { title: 'Pollen tube growth', text: 'The tube enters through the micropyle. Two sperm travel through the tube; guidance by synergids is illustrative.' },
  { title: 'Double fertilisation', text: 'Sperm + egg → zygote (2n). Sperm + central cell → endosperm (3n in this typical model).' },
  { title: 'Seed & fruit development', text: 'The ovule becomes a seed; the ovary wall develops into the fruit. The embryo is diploid; endosperm persistence varies.' }
][clamp(stage, 0, 4)]; }
export const OBJECTIVES = { 'germination-order': { responseSchema: { type: 'array', items: ['imbibition', 'radicle', 'shoot', 'true-leaves'] }, answer: ['imbibition', 'radicle', 'shoot', 'true-leaves'] }, 'identify-meristem': { responseSchema: { type: 'string', enum: ['shoot:apex', 'root:tip', 'bud:1'] }, answer: 'shoot:apex' }, 'double-fertilisation': { responseSchema: { type: 'string', enum: ['zygote', 'endosperm', 'pollen'] }, answer: 'endosperm' }, 'tropism-direction': { responseSchema: { type: 'string', enum: ['toward-light', 'away-from-light', 'no-response'] }, answer: 'toward-light' }, 'life-ploidy': { responseSchema: { type: 'string', enum: ['haploid', 'diploid', 'triploid'] }, answer: 'diploid' } };
export function checkObjective(id: string, response: unknown) { const objective = OBJECTIVES[id as keyof typeof OBJECTIVES]; if (!objective) throw new Error(`Unknown objective: ${id}`); const correct = JSON.stringify(response) === JSON.stringify(objective.answer); return { objectiveId: id, correct, response }; }
export const ACTIONS = ['select','focus','isolate','setParameter','play','pause','step','seek','resetView','setLayer','setInteractive','setView','checkResponse','export','setSeed','transferPollen','pollinate','advanceReproduction','setCameraPreset','setSpeed','setSpecies','setMode','setExperiment','prune','abscise','activateBud','triggerTrap','trace','releaseSeed'];
export function assetMetadata() { return { id: 'local:plant:bean:v1', revision: 2, typeId: 'plant:organism', organism: 'Phaseolus vulgaris (representative)', stage: 'vegetative', file: 'procedural:PlantGeometry.tsx', unit: 'scene units', scale: '1 unit = illustrative 10 cm; not measured', licence: 'authored reconstruction; no external asset', fidelityClass: 'evidence-guided procedural', axes: 'Y-up; root -Y; shoot +Y', pivot: 'soil surface', anchors: ['shoot:apex', 'root:tip', 'shoot:node:1'], geometryEvidence: 'OpenStax 30.2–30.3; generic eudicot morphology', motionEvidence: 'Illustrative bounded developmental rules; no empirical growth-rate prediction' }; }
