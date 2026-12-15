// PIP WAS HERE — Pip changed 7 things in every picture. The sprite
// slipped into the gallery at night; you are the night guard, and
// every change must be spotted before dawn opens the doors.
// ROLE: the data tables. 12 scenes, 7 hidden changes in each (84 in
// all), 28 painted props per scene (336 in all) drawn from 31 prop
// kinds. Every count the game shows is recounted from these tables.
// A scene is a palette, a backdrop kind and three prop pools (sky,
// middle ground, foreground); the engine lays the props out from the
// scene seed, so the BEFORE picture on the left and Pip's AFTER
// picture on the right match exactly except for his seven changes.

export const DIFFS_PER_SCENE = 7;
export const PROPS_PER_SCENE = 28; // 6 sky + 10 middle + 12 foreground
export const SCENE_TIME = 240; // seconds until dawn
export const HINTS_PER_SCENE = 3;

// The seven ways Pip can change a prop. Each scene uses every kind
// once, rotated by the scene number so no two scenes cheat alike:
// a prop vanishes, changes colour, grows, turns into another prop,
// slides sideways, faces the other way, or shrinks.
export const DIFF_KINDS = ['gone', 'colour', 'grow', 'swap', 'slide', 'flip', 'shrink'];
export const FLIPPABLE = ['cat', 'boat', 'sign', 'stall', 'telescope', 'fish', 'umbrella', 'banner', 'chair', 'snowman', 'globe', 'tent'];

export const PROP_KINDS = [
  'lantern', 'banner', 'stall', 'crate', 'barrel', 'boat', 'pine',
  'snowman', 'lamp', 'bench', 'sign', 'umbrella', 'cactus', 'palm',
  'tent', 'fish', 'coral', 'shell', 'pumpkin', 'haystack', 'bamboo',
  'telescope', 'cat', 'fountain', 'shelf', 'globe', 'chair', 'kelp',
  'cloud', 'bird', 'star',
];

// Colours are jewel-bright on purpose: a deep saturated sky and
// floor in every scene so the big shapes read first, one hot accent,
// deep ink outlines, and props in saturated enamel tones.
// sky = [top, horizon], far = silhouette band, ground/ground2 =
// the two floor tones, pal = prop colours.
export const SCENES = [
  {
    id: 'market', name: 'Lantern Night Market', sub: 'Pip started with the dumpling stalls',
    seed: 1103, backdrop: 'rooftops',
    sky: ['#1d2a6b', '#7a2e6d'], far: '#2a1e4f', ground: '#5b2a4a', ground2: '#471f3c',
    accent: '#ffb02e', ink: '#160f2e',
    pal: ['#ff5a3c', '#ffb02e', '#2ec4b6', '#3a86ff', '#ff2e88', '#ffe66d'],
    skyPool: ['lantern', 'banner', 'cloud', 'lantern', 'bird', 'banner'],
    midPool: ['stall', 'lamp', 'crate', 'stall', 'sign', 'barrel', 'stall', 'lamp', 'crate', 'banner'],
    groundPool: ['crate', 'barrel', 'cat', 'stall', 'lantern', 'bench', 'crate', 'sign', 'barrel', 'cat', 'lamp', 'crate'],
  },
  {
    id: 'harbour', name: 'Lighthouse Harbour', sub: 'the boats came home one sail short',
    seed: 2207, backdrop: 'lighthouse',
    sky: ['#0b3d91', '#2a9d8f'], far: '#073b4c', ground: '#118ab2', ground2: '#0b6e8c',
    accent: '#ef476f', ink: '#06283d',
    pal: ['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#f78c6b', '#fff3d6'],
    skyPool: ['cloud', 'bird', 'cloud', 'bird', 'cloud', 'bird'],
    midPool: ['boat', 'boat', 'lamp', 'boat', 'sign', 'boat', 'crate', 'boat', 'lamp', 'boat'],
    groundPool: ['crate', 'barrel', 'bench', 'cat', 'lamp', 'crate', 'barrel', 'sign', 'bench', 'crate', 'cat', 'barrel'],
  },
  {
    id: 'snow', name: 'Snowy Pine Village', sub: 'someone moved the snowmen in the night',
    seed: 3311, backdrop: 'mountains',
    sky: ['#123a7d', '#5e60ce'], far: '#1d3557', ground: '#dbeafe', ground2: '#bfdbfe',
    accent: '#e63946', ink: '#10243e',
    pal: ['#06d6a0', '#e63946', '#ffb703', '#118ab2', '#ffffff', '#2ec4b6'],
    skyPool: ['cloud', 'star', 'cloud', 'bird', 'cloud', 'star'],
    midPool: ['pine', 'lamp', 'pine', 'sign', 'pine', 'bench', 'pine', 'lamp', 'pine', 'crate'],
    groundPool: ['snowman', 'pine', 'cat', 'lamp', 'bench', 'snowman', 'crate', 'sign', 'pine', 'cat', 'snowman', 'lamp'],
  },
  {
    id: 'library', name: 'The Grand Library', sub: 'seven books are not where they were',
    seed: 4417, backdrop: 'library',
    sky: ['#57194d', '#8a3a63'], far: '#401238', ground: '#8a4a24', ground2: '#71400f',
    accent: '#ffb02e', ink: '#24081f',
    pal: ['#e63946', '#06d6a0', '#118ab2', '#ffb703', '#9b5de5', '#c95d8f'],
    skyPool: ['lantern', 'banner', 'lantern', 'banner', 'lantern', 'banner'],
    midPool: ['shelf', 'globe', 'shelf', 'lamp', 'shelf', 'chair', 'shelf', 'globe', 'shelf', 'sign'],
    groundPool: ['chair', 'crate', 'cat', 'globe', 'lamp', 'bench', 'chair', 'crate', 'cat', 'sign', 'globe', 'chair'],
  },
  {
    id: 'oasis', name: 'Desert Oasis Caravan', sub: 'the caravan lost more than its way',
    seed: 5521, backdrop: 'dunes',
    sky: ['#7b2d8b', '#ff9e3c'], far: '#b3541e', ground: '#f2b544', ground2: '#dd9430',
    accent: '#00a896', ink: '#3d1d05',
    pal: ['#00a896', '#e63946', '#2ec4b6', '#ff5a3c', '#ffe66d', '#7b2d8b'],
    skyPool: ['cloud', 'bird', 'cloud', 'bird', 'cloud', 'bird'],
    midPool: ['palm', 'tent', 'cactus', 'palm', 'sign', 'tent', 'palm', 'crate', 'cactus', 'palm'],
    groundPool: ['crate', 'barrel', 'cat', 'cactus', 'tent', 'bench', 'crate', 'sign', 'barrel', 'cat', 'lamp', 'crate'],
  },
  {
    id: 'station', name: 'Rainy Station Platform', sub: 'the last train left something behind',
    seed: 6623, backdrop: 'train',
    sky: ['#14213d', '#3a5a8c'], far: '#0d1b2e', ground: '#355070', ground2: '#2a405c',
    accent: '#ffb703', ink: '#0a1428',
    pal: ['#e63946', '#3a86ff', '#ffb703', '#06d6a0', '#9b5de5', '#f2ead2'],
    skyPool: ['cloud', 'cloud', 'bird', 'cloud', 'cloud', 'bird'],
    midPool: ['lamp', 'sign', 'bench', 'lamp', 'crate', 'sign', 'lamp', 'bench', 'crate', 'lamp'],
    groundPool: ['umbrella', 'crate', 'cat', 'bench', 'umbrella', 'sign', 'crate', 'umbrella', 'cat', 'lamp', 'bench', 'crate'],
  },
  {
    id: 'reef', name: 'Coral Reef Gallery', sub: 'even the fish are not the same fish',
    seed: 7729, backdrop: 'reef',
    sky: ['#14507e', '#2a7fa8'], far: '#17557f', ground: '#e8c86a', ground2: '#d4ae4e',
    accent: '#ff5a3c', ink: '#012a4a',
    pal: ['#ff5a3c', '#ffb02e', '#06d6a0', '#e56ba8', '#f2e3b3', '#5c8ab0'],
    skyPool: ['fish', 'fish', 'fish', 'fish', 'fish', 'fish'],
    midPool: ['fish', 'kelp', 'fish', 'coral', 'fish', 'kelp', 'fish', 'coral', 'fish', 'kelp'],
    groundPool: ['coral', 'shell', 'kelp', 'coral', 'shell', 'coral', 'coral', 'kelp', 'shell', 'coral', 'shell', 'kelp'],
  },
  {
    id: 'farm', name: 'Harvest Farm at Dusk', sub: 'the pumpkins have been rearranged',
    seed: 8831, backdrop: 'barn',
    sky: ['#5e60ce', '#ff7b54'], far: '#4a2c6d', ground: '#e07a1f', ground2: '#c2610f',
    accent: '#ffb703', ink: '#2d1450',
    pal: ['#ff7b1c', '#ffb703', '#38b000', '#e63946', '#ffe66d', '#7b2d8b'],
    skyPool: ['cloud', 'bird', 'cloud', 'bird', 'cloud', 'bird'],
    midPool: ['haystack', 'sign', 'pine', 'haystack', 'crate', 'pine', 'haystack', 'lamp', 'pine', 'crate'],
    groundPool: ['pumpkin', 'crate', 'cat', 'pumpkin', 'barrel', 'bench', 'pumpkin', 'sign', 'crate', 'cat', 'pumpkin', 'barrel'],
  },
  {
    id: 'square', name: 'Clocktower Square', sub: 'the clock struck thirteen, then hid',
    seed: 9937, backdrop: 'clocktower',
    sky: ['#0b3d91', '#48cae4'], far: '#123a6d', ground: '#7f5539', ground2: '#654321',
    accent: '#e63946', ink: '#0a1e3c',
    pal: ['#e63946', '#118ab2', '#ffb703', '#06d6a0', '#ffe66d', '#9b5de5'],
    skyPool: ['banner', 'cloud', 'bird', 'banner', 'cloud', 'bird'],
    midPool: ['stall', 'lamp', 'bench', 'stall', 'sign', 'lamp', 'stall', 'bench', 'crate', 'lamp'],
    groundPool: ['fountain', 'bench', 'cat', 'crate', 'lamp', 'fountain', 'sign', 'bench', 'cat', 'crate', 'lamp', 'bench'],
  },
  {
    id: 'garden', name: 'Bamboo Tea Garden', sub: 'the tea went cold while Pip played',
    seed: 10441, backdrop: 'bridge',
    sky: ['#065f46', '#34d399'], far: '#04402f', ground: '#16a34a', ground2: '#12823c',
    accent: '#ff5a3c', ink: '#052e22',
    pal: ['#22c55e', '#ff5a3c', '#ffe66d', '#a16207', '#2ec4b6', '#ffb02e'],
    skyPool: ['lantern', 'bird', 'cloud', 'lantern', 'bird', 'cloud'],
    midPool: ['bamboo', 'lantern', 'bamboo', 'sign', 'bamboo', 'bench', 'bamboo', 'lantern', 'bamboo', 'crate'],
    groundPool: ['lantern', 'bench', 'cat', 'crate', 'bamboo', 'sign', 'lantern', 'cat', 'bench', 'crate', 'lantern', 'bamboo'],
  },
  {
    id: 'springs', name: 'Volcano Hot Springs', sub: 'steam hides a multitude of changes',
    seed: 11543, backdrop: 'volcano',
    sky: ['#3a0ca3', '#7209b7'], far: '#2a0766', ground: '#6d28a8', ground2: '#581c87',
    accent: '#ff8500', ink: '#1d0640',
    pal: ['#ff8500', '#06d6a0', '#ffe66d', '#3a86ff', '#f15bb5', '#ffb02e'],
    skyPool: ['cloud', 'cloud', 'bird', 'cloud', 'cloud', 'bird'],
    midPool: ['pine', 'lantern', 'pine', 'sign', 'pine', 'bench', 'pine', 'lantern', 'pine', 'crate'],
    groundPool: ['barrel', 'bench', 'cat', 'lantern', 'crate', 'sign', 'barrel', 'cat', 'bench', 'lantern', 'crate', 'barrel'],
  },
  {
    id: 'observatory', name: 'Observatory Hill', sub: 'Pip saved the starriest picture for last',
    seed: 12647, backdrop: 'observatory',
    sky: ['#171748', '#4520a0'], far: '#23236b', ground: '#1a5c36', ground2: '#144a2b',
    accent: '#ffd60a', ink: '#05052a',
    pal: ['#ffd60a', '#4cc9f0', '#ff5a3c', '#06d6a0', '#ffffff', '#f15bb5'],
    skyPool: ['star', 'star', 'cloud', 'star', 'star', 'cloud'],
    midPool: ['pine', 'telescope', 'pine', 'lamp', 'pine', 'sign', 'pine', 'telescope', 'pine', 'bench'],
    groundPool: ['telescope', 'cat', 'crate', 'lamp', 'bench', 'sign', 'telescope', 'cat', 'crate', 'lamp', 'bench', 'cat'],
  },
];

export const COUNTS = {
  scenes: SCENES.length,
  diffs: SCENES.length * DIFFS_PER_SCENE,
  props: SCENES.length * PROPS_PER_SCENE,
  propKinds: PROP_KINDS.length,
};
