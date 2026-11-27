import type { Parameters } from './plant';
export type LifePhase = { name: string; ploidy: string; day: number; entity: string; description: string };
export const LIFE_DAYS = [0, 4, 18, 28, 35, 42];
export const LIFE_PHASES: Record<Parameters['lifeType'], LifePhase[]> = {
  angiosperm: [
    { name: 'Seed', ploidy: '2n embryo', day: 0, entity: 'seed:embryo', description: 'Dormant embryo enclosed by a seed coat.' },
    { name: 'Germination', ploidy: '2n', day: 4, entity: 'seed:radicle', description: 'Imbibition, radicle emergence and establishment.' },
    { name: 'Vegetative', ploidy: '2n', day: 18, entity: 'shoot:apex', description: 'The sporophyte grows new organs from meristems.' },
    { name: 'Flowering', ploidy: 'n gametophytes', day: 28, entity: 'flower:stigma', description: 'Meiosis in anthers and ovules produces reduced gametophytes.' },
    { name: 'Fertilisation', ploidy: '2n / 3n', day: 35, entity: 'flower:egg', description: 'Egg + sperm → zygote; central cell + sperm → endosperm.' },
    { name: 'Fruit & seed', ploidy: '2n embryo', day: 42, entity: 'flower:fruit', description: 'Ovules become seeds; ovary wall becomes fruit.' }
  ],
  fern: [
    { name: 'Spore', ploidy: 'n', day: 0, entity: 'life:spore', description: 'A haploid spore is released from a sporangium.' },
    { name: 'Gametophyte', ploidy: 'n', day: 4, entity: 'life:gametophyte', description: 'A free-living prothallus develops by mitosis.' },
    { name: 'Gametes', ploidy: 'n', day: 18, entity: 'life:gametophyte', description: 'Antheridia produce sperm; archegonia contain eggs.' },
    { name: 'Fertilisation', ploidy: 'n + n → 2n', day: 28, entity: 'life:gametophyte', description: 'Motile sperm require water to reach an egg.' },
    { name: 'Sporophyte', ploidy: '2n', day: 35, entity: 'life:sporophyte', description: 'A new sporophyte grows from the gametophyte.' },
    { name: 'Sori', ploidy: '2n → n', day: 42, entity: 'life:sporangium', description: 'Meiosis in sporangia produces haploid spores.' }
  ],
  moss: [
    { name: 'Spore', ploidy: 'n', day: 0, entity: 'life:spore', description: 'Haploid spores germinate into protonema.' },
    { name: 'Protonema', ploidy: 'n', day: 4, entity: 'life:gametophyte', description: 'A filamentous juvenile gametophyte.' },
    { name: 'Gametophyte', ploidy: 'n', day: 18, entity: 'life:gametophyte', description: 'Leafy gametophytes bear gametangia.' },
    { name: 'Fertilisation', ploidy: 'n + n → 2n', day: 28, entity: 'life:gametophyte', description: 'Sperm swim through water to the egg.' },
    { name: 'Sporophyte', ploidy: '2n', day: 35, entity: 'life:sporophyte', description: 'A dependent sporophyte remains attached to the gametophyte.' },
    { name: 'Capsule', ploidy: '2n → n', day: 42, entity: 'life:sporangium', description: 'Meiosis in the capsule produces spores.' }
  ],
  gymnosperm: [
    { name: 'Seed', ploidy: '2n embryo', day: 0, entity: 'seed:embryo', description: 'A naked seed contains an embryo and female gametophyte reserves.' },
    { name: 'Seedling', ploidy: '2n', day: 4, entity: 'seed:radicle', description: 'The sporophyte establishes root and shoot.' },
    { name: 'Sporophyte', ploidy: '2n', day: 18, entity: 'life:sporophyte', description: 'The dominant sporophyte produces cones.' },
    { name: 'Pollination', ploidy: 'n pollen', day: 28, entity: 'life:cone', description: 'Pollen is transferred to ovulate cones, usually by wind.' },
    { name: 'Fertilisation', ploidy: 'n + n → 2n', day: 35, entity: 'life:cone', description: 'Sperm fertilise eggs; typical conifers lack double fertilisation.' },
    { name: 'Naked seed', ploidy: '2n embryo', day: 42, entity: 'life:seed', description: 'Seeds are not enclosed in an ovary-derived fruit.' }
  ]
};
export function lifePhaseIndex(day: number) { return LIFE_DAYS.reduce((phase, boundary, i) => day >= boundary ? i : phase, 0); }
export function lifePhase(p: Parameters) { return LIFE_PHASES[p.lifeType][lifePhaseIndex(p.day)]; }
