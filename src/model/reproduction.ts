import type { Parameters, PlantNode, Vec3 } from './plant';
export const REPRO_STAGES = ['Flower', 'Pollination', 'Pollen tube', 'Fertilisation', 'Seed & fruit'] as const;
export const REPRO_DAYS = [28, 30, 32, 35, 42];
export type ReproductiveCell = { id: string; label: string; position: Vec3; ploidy: string; role: string };
export const EMBRYO_SAC: ReproductiveCell[] = [
  { id: 'flower:egg', label: 'Egg', position: [0, -0.38, 0.12], ploidy: 'n', role: 'Fuses with sperm 1 → zygote (2n)' },
  { id: 'flower:synergid:1', label: 'Synergid', position: [-0.23, -0.32, 0.1], ploidy: 'n', role: 'Guides pollen tube; degenerates after reception' },
  { id: 'flower:synergid:2', label: 'Synergid', position: [0.23, -0.32, 0.1], ploidy: 'n', role: 'Guides pollen tube; degenerates after reception' },
  { id: 'flower:central', label: 'Central cell', position: [0, 0.04, 0.12], ploidy: '2 polar nuclei (n+n)', role: 'Fuses with sperm 2 → endosperm (3n)' },
  { id: 'flower:antipodal:1', label: 'Antipodal', position: [-0.18, 0.4, 0], ploidy: 'n', role: 'Chalazal accessory cell; later degenerates' },
  { id: 'flower:antipodal:2', label: 'Antipodal', position: [0, 0.48, 0], ploidy: 'n', role: 'Chalazal accessory cell; later degenerates' },
  { id: 'flower:antipodal:3', label: 'Antipodal', position: [0.18, 0.4, 0], ploidy: 'n', role: 'Chalazal accessory cell; later degenerates' }
];
export function reproductionGraph(p: Parameters): PlantNode[] {
  const stage = REPRO_STAGES[p.reproductionStage]; const node = (id: string, type: string, parentId: string | null, position: Vec3): PlantNode => ({ id, typeId: `plant:${type}`, parentId, axis: 'shoot', attachmentId: parentId || 'flower', position, orientation: [0, 1, 0], length: 0.2, age: p.reproductionStage, stage, recipe: type.split(':').pop() || 'flower', anchors: { proximal: position, distal: [position[0], position[1] + 0.2, position[2]] }, species: 'arabidopsis' });
  const nodes = [node('flower', 'organ:flower', null, [0, 0, 0]), node('flower:sepal', 'organ:sepal', 'flower', [0, 0.2, 0]), node('flower:petal', 'organ:petal', 'flower', [0, 0.65, 0]), node('flower:stamen', 'organ:stamen', 'flower', [0.65, 1.1, 0]), node('flower:anther', 'organ:anther', 'flower:stamen', [0.65, 1.1, 0]), node('flower:filament', 'organ:filament', 'flower:stamen', [0.3, 0.7, 0]), node('flower:pollen', 'cell:pollen', p.reproductionStage >= 1 ? 'flower:stigma' : 'flower:anther', p.reproductionStage >= 1 ? [0.1, 1.65, 0] : [0.65, 1.1, 0]), node('flower:carpel', 'organ:carpel', 'flower', [0, 0.5, 0]), node('flower:stigma', 'organ:stigma', 'flower:carpel', [0, 1.5, 0]), node('flower:style', 'organ:style', 'flower:carpel', [0, 1, 0]), node('flower:ovary', 'organ:ovary', 'flower:carpel', [0, 0.2, 0]), node('flower:ovule', 'organ:ovule', 'flower:ovary', [0, 0.2, 0]), node('flower:micropyle', 'organ:micropyle', 'flower:ovule', [0, -0.3, 0]), node('flower:embryo-sac', 'tissue:embryo-sac', 'flower:ovule', [0, 0.2, 0])];
  for (const cell of EMBRYO_SAC) nodes.push(node(cell.id, `cell:${cell.id.includes('synergid') ? 'synergid' : cell.id.includes('antipodal') ? 'antipodal' : cell.id.split(':').pop()}`, 'flower:embryo-sac', cell.position));
  if (p.reproductionStage >= 2) { nodes.push(node('flower:tube', 'organ:pollen-tube', 'flower:pollen', [0, 1.4, 0]), node('flower:sperm:1', 'cell:sperm', 'flower:pollen', [0, 0.8, 0]), node('flower:sperm:2', 'cell:sperm', 'flower:pollen', [0, 0.6, 0])); }
  if (p.reproductionStage >= 3) { nodes.push(node('flower:zygote', 'cell:zygote', 'flower:egg', [0, -0.38, 0.12]), node('flower:endosperm', 'tissue:endosperm', 'flower:central', [0, 0.04, 0.12])); }
  if (p.reproductionStage >= 4) { nodes.push(node('flower:fruit', 'organ:fruit', 'flower:ovary', [0, 0, 0])); for (let i = 0; i < 6; i++) nodes.push(node(`flower:seed:${i + 1}`, 'organ:seed', 'flower:fruit', [i % 2 ? 0.12 : -0.12, 0.4 - i * 0.18, 0])); }
  return nodes;
}
export function canAdvanceReproduction(p: Parameters) { return p.compatible || p.reproductionStage === 0; }
export function fertilisationProducts() { return [{ sperm: 'flower:sperm:1', target: 'flower:egg', product: 'flower:zygote', ploidy: '2n' }, { sperm: 'flower:sperm:2', target: 'flower:central', product: 'flower:endosperm', ploidy: '3n' }]; }
