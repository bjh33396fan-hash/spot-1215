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

// Colours are dusty on purpose: one family per scene, a single warm
// accent, deep ink outlines. sky = [top, horizon], far = silhouette
// band, ground/ground2 = the two floor tones, pal = prop colours.
export const SCENES = [
  {
    id: 'market', name: 'Lantern Night Market', sub: 'Pip started with the dumpling stalls',
    seed: 1103, backdrop: 'rooftops',
    sky: ['#55506e', '#9a7a80'], far: '#605670', ground: '#7d6656', ground2: '#6a5546',
    accent: '#e0a458', ink: '#2c2438',
    pal: ['#c96f4a', '#d9a05b', '#7d9b76', '#5f7f8c', '#b5524c', '#e3d3ae'],
    skyPool: ['lantern', 'banner', 'cloud', 'lantern', 'bird', 'banner'],
    midPool: ['stall', 'lamp', 'crate', 'stall', 'sign', 'barrel', 'stall', 'lamp', 'crate', 'banner'],
    groundPool: ['crate', 'barrel', 'cat', 'stall', 'lantern', 'bench', 'crate', 'sign', 'barrel', 'cat', 'lamp', 'crate'],
  },
  {
    id: 'harbour', name: 'Lighthouse Harbour', sub: 'the boats came home one sail short',
    seed: 2207, backdrop: 'lighthouse',
    sky: ['#7fa3b8', '#d9c9a8'], far: '#5d7d8c', ground: '#4e7d8a', ground2: '#426b78',
    accent: '#c9553e', ink: '#26343e',
    pal: ['#c9553e', '#e3d3ae', '#5f7f8c', '#d9a05b', '#7d9b76', '#8a5f4a'],
    skyPool: ['cloud', 'bird', 'cloud', 'bird', 'cloud', 'bird'],
    midPool: ['boat', 'boat', 'lamp', 'boat', 'sign', 'boat', 'crate', 'boat', 'lamp', 'boat'],
    groundPool: ['crate', 'barrel', 'bench', 'cat', 'lamp', 'crate', 'barrel', 'sign', 'bench', 'crate', 'cat', 'barrel'],
  },
  {
    id: 'snow', name: 'Snowy Pine Village', sub: 'someone moved the snowmen in the night',
    seed: 3311, backdrop: 'mountains',
    sky: ['#8fb0c4', '#e0ddd2'], far: '#6e8a9c', ground: '#e6e2d6', ground2: '#d4cfbe',
    accent: '#b5524c', ink: '#33424e',
    pal: ['#4e7263', '#b5524c', '#d9a05b', '#5f7f8c', '#e8e4da', '#7d9b76'],
    skyPool: ['cloud', 'star', 'cloud', 'bird', 'cloud', 'star'],
    midPool: ['pine', 'lamp', 'pine', 'sign', 'pine', 'bench', 'pine', 'lamp', 'pine', 'crate'],
    groundPool: ['snowman', 'pine', 'cat', 'lamp', 'bench', 'snowman', 'crate', 'sign', 'pine', 'cat', 'snowman', 'lamp'],
  },
  {
    id: 'library', name: 'The Grand Library', sub: 'seven books are not where they were',
    seed: 4417, backdrop: 'library',
    sky: ['#63523f', '#82684c'], far: '#52402f', ground: '#73573c', ground2: '#624a34',
    accent: '#d9a05b', ink: '#2e2118',
    pal: ['#8a4a3c', '#4e6e5c', '#3e5a74', '#b5823c', '#6e4a63', '#c9b48a'],
    skyPool: ['lantern', 'banner', 'lantern', 'banner', 'lantern', 'banner'],
    midPool: ['shelf', 'globe', 'shelf', 'lamp', 'shelf', 'chair', 'shelf', 'globe', 'shelf', 'sign'],
    groundPool: ['chair', 'crate', 'cat', 'globe', 'lamp', 'bench', 'chair', 'crate', 'cat', 'sign', 'globe', 'chair'],
  },
  {
    id: 'oasis', name: 'Desert Oasis Caravan', sub: 'the caravan lost more than its way',
    seed: 5521, backdrop: 'dunes',
    sky: ['#c9a06b', '#e8d9b0'], far: '#b5824e', ground: '#dcbd85', ground2: '#cba96f',
    accent: '#4e7d74', ink: '#4a3520',
    pal: ['#4e7d74', '#b5524c', '#7d9b5c', '#c96f4a', '#e3d3ae', '#8a5f4a'],
    skyPool: ['cloud', 'bird', 'cloud', 'bird', 'cloud', 'bird'],
    midPool: ['palm', 'tent', 'cactus', 'palm', 'sign', 'tent', 'palm', 'crate', 'cactus', 'palm'],
    groundPool: ['crate', 'barrel', 'cat', 'cactus', 'tent', 'bench', 'crate', 'sign', 'barrel', 'cat', 'lamp', 'crate'],
  },
  {
    id: 'station', name: 'Rainy Station Platform', sub: 'the last train left something behind',
    seed: 6623, backdrop: 'train',
    sky: ['#5c6e7d', '#9aa5a3'], far: '#43525e', ground: '#6b6f6a', ground2: '#585c58',
    accent: '#c9a03c', ink: '#26303a',
    pal: ['#b5524c', '#3e5a74', '#c9a03c', '#5c7263', '#8a5f6e', '#d8d2c2'],
    skyPool: ['cloud', 'cloud', 'bird', 'cloud', 'cloud', 'bird'],
    midPool: ['lamp', 'sign', 'bench', 'lamp', 'crate', 'sign', 'lamp', 'bench', 'crate', 'lamp'],
    groundPool: ['umbrella', 'crate', 'cat', 'bench', 'umbrella', 'sign', 'crate', 'umbrella', 'cat', 'lamp', 'bench', 'crate'],
  },
  {
    id: 'reef', name: 'Coral Reef Gallery', sub: 'even the fish are not the same fish',
    seed: 7729, backdrop: 'reef',
    sky: ['#47737c', '#7fa3a3'], far: '#3d686e', ground: '#c9b98f', ground2: '#b3a37a',
    accent: '#d97757', ink: '#17323c',
    pal: ['#d97757', '#e0a458', '#7fb069', '#c95d7b', '#e8e0c8', '#5c8ab0'],
    skyPool: ['fish', 'fish', 'fish', 'fish', 'fish', 'fish'],
    midPool: ['fish', 'kelp', 'fish', 'coral', 'fish', 'kelp', 'fish', 'coral', 'fish', 'kelp'],
    groundPool: ['coral', 'shell', 'kelp', 'coral', 'shell', 'coral', 'coral', 'kelp', 'shell', 'coral', 'shell', 'kelp'],
  },
  {
    id: 'farm', name: 'Harvest Farm at Dusk', sub: 'the pumpkins have been rearranged',
    seed: 8831, backdrop: 'barn',
    sky: ['#8a6a7d', '#e0b48a'], far: '#6e5245', ground: '#a97e4a', ground2: '#94703f',
    accent: '#c96f2e', ink: '#3a2a1c',
    pal: ['#c96f2e', '#d9a05b', '#7d9b5c', '#b5524c', '#e3d3ae', '#8a5f4a'],
    skyPool: ['cloud', 'bird', 'cloud', 'bird', 'cloud', 'bird'],
    midPool: ['haystack', 'sign', 'pine', 'haystack', 'crate', 'pine', 'haystack', 'lamp', 'pine', 'crate'],
    groundPool: ['pumpkin', 'crate', 'cat', 'pumpkin', 'barrel', 'bench', 'pumpkin', 'sign', 'crate', 'cat', 'pumpkin', 'barrel'],
  },
  {
    id: 'square', name: 'Clocktower Square', sub: 'the clock struck thirteen, then hid',
    seed: 9937, backdrop: 'clocktower',
    sky: ['#7d94a8', '#dcc7a3'], far: '#5c6e7d', ground: '#9a8f7d', ground2: '#857a68',
    accent: '#b5524c', ink: '#2e3742',
    pal: ['#b5524c', '#5f7f8c', '#d9a05b', '#7d9b76', '#e3d3ae', '#8a5f6e'],
    skyPool: ['banner', 'cloud', 'bird', 'banner', 'cloud', 'bird'],
    midPool: ['stall', 'lamp', 'bench', 'stall', 'sign', 'lamp', 'stall', 'bench', 'crate', 'lamp'],
    groundPool: ['fountain', 'bench', 'cat', 'crate', 'lamp', 'fountain', 'sign', 'bench', 'cat', 'crate', 'lamp', 'bench'],
  },
  {
    id: 'garden', name: 'Bamboo Tea Garden', sub: 'the tea went cold while Pip played',
    seed: 10441, backdrop: 'bridge',
    sky: ['#8aa88f', '#d9ddc2'], far: '#5c7d63', ground: '#7d9b76', ground2: '#6a8563',
    accent: '#c9553e', ink: '#2c3a2e',
    pal: ['#4e7d5c', '#c9553e', '#e3d3ae', '#8a6a4a', '#5f8c7d', '#d9a05b'],
    skyPool: ['lantern', 'bird', 'cloud', 'lantern', 'bird', 'cloud'],
    midPool: ['bamboo', 'lantern', 'bamboo', 'sign', 'bamboo', 'bench', 'bamboo', 'lantern', 'bamboo', 'crate'],
    groundPool: ['lantern', 'bench', 'cat', 'crate', 'bamboo', 'sign', 'lantern', 'cat', 'bench', 'crate', 'lantern', 'bamboo'],
  },
  {
    id: 'springs', name: 'Volcano Hot Springs', sub: 'steam hides a multitude of changes',
    seed: 11543, backdrop: 'volcano',
    sky: ['#7d7a8c', '#d9bfa3'], far: '#5c5568', ground: '#8c7d6e', ground2: '#786a5c',
    accent: '#c96f4a', ink: '#322c38',
    pal: ['#c96f4a', '#4e7263', '#e3d3ae', '#5f7f8c', '#b5524c', '#d9a05b'],
    skyPool: ['cloud', 'cloud', 'bird', 'cloud', 'cloud', 'bird'],
    midPool: ['pine', 'lantern', 'pine', 'sign', 'pine', 'bench', 'pine', 'lantern', 'pine', 'crate'],
    groundPool: ['barrel', 'bench', 'cat', 'lantern', 'crate', 'sign', 'barrel', 'cat', 'bench', 'lantern', 'crate', 'barrel'],
  },
  {
    id: 'observatory', name: 'Observatory Hill', sub: 'Pip saved the starriest picture for last',
    seed: 12647, backdrop: 'observatory',
    sky: ['#363c5c', '#666380'], far: '#444866', ground: '#4f5e55', ground2: '#425149',
    accent: '#e0c458', ink: '#1c2038',
    pal: ['#e0c458', '#8a9bb5', '#c96f4a', '#7d9b76', '#e8e4da', '#b5524c'],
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
