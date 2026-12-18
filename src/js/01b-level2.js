// ---------------------------------------------------------------- level two
// The Ember Isle: a volcanic island reached after the beacon. Same engine, its
// own five zones, its own pits, platforms, checkpoints, enemies and boss.
var L2 = {
  id: 2,
  name: 'The Ember Isle',
  blurb: 'A volcano answers the beacon. Cross the burning island and light the signal fire.',
  world: 7000,
  arenaL: 6090, arenaR: 6660, bossAt: 6160, gateX: 5400, beaconX: 6820,

  zones: [
    { name: 'The Black Shore', x0: 0, x1: 1400 },
    { name: 'The Ash Grove', x0: 1400, x1: 3600 },
    { name: 'The Lava Tubes', x0: 3600, x1: 5200 },
    { name: 'The Obsidian Span', x0: 5200, x1: 6000 },
    { name: 'The Crater Rim', x0: 6000, x1: 7000 }
  ],

  // volcanic palettes: black rock, molten light, ash haze
  themes: [
    mkTheme({ skyT: '#3b1030', skyB: '#ff7a2f', gT: '#ffd08a', gB: '#b4552a', far: '#5c2140', tree1: '#2a1220', tree2: '#180a14', sun: 1, stars: 0.1, moon: 0, sea: 1, palm: 0, dens: 0.3, grass: 0.05, fire: 0.1, fg: 0.25 }),
    mkTheme({ skyT: '#2a0f1c', skyB: '#c8451f', gT: '#8a5a3a', gB: '#3a2018', far: '#3d1524', tree1: '#1b0d13', tree2: '#0f0709', sun: 0.15, stars: 0.1, moon: 0, sea: 0, palm: 0, dens: 0.9, grass: 0.15, fire: 1, fg: 1 }),
    mkTheme({ skyT: '#1a0a18', skyB: '#7a2418', gT: '#6b3a2a', gB: '#2a1410', far: '#3a1220', tree1: '#1a0a12', tree2: '#100608', sun: 0, stars: 0, moon: 0, sea: 0, palm: 0, dens: 0, grass: 0, fire: 0.8, fg: 0.7 }),
    mkTheme({ skyT: '#2b0b22', skyB: '#ff8a3c', gT: '#ffb26b', gB: '#7a2f18', far: '#4a1626', tree1: '#1c0a14', tree2: '#12060c', sun: 0.35, stars: 0.25, moon: 0, sea: 0, palm: 0, dens: 0.1, grass: 0.05, fire: 0.5, fg: 0.3 }),
    mkTheme({ skyT: '#140617', skyB: '#b8341f', gT: '#7a3a2a', gB: '#24100e', far: '#2e0f1c', tree1: '#160810', tree2: '#0c0509', sun: 0, stars: 0.55, moon: 1, sea: 0, palm: 0, dens: 0.05, grass: 0.05, fire: 0.9, fg: 0.45 })
  ],

  pits: [
    { x: 1620, w: 95 }, { x: 2380, w: 120 }, { x: 3050, w: 110 },
    { x: 3900, w: 120 }, { x: 4520, w: 100 }, { x: 5300, w: 130 }
  ],

  plats: [
    { x: 880, w: 110, y: 238 }, { x: 2150, w: 120, y: 232 }, { x: 2760, w: 130, y: 226 },
    { x: 4200, w: 120, y: 230 }, { x: 4980, w: 120, y: 224 }, { x: 5620, w: 110, y: 236 }
  ],

  checkpoints: [
    { name: 'The Black Shore', x: 60 }, { name: 'The Ash Grove', x: 1450 },
    { name: 'The Lava Tubes', x: 3620 }, { name: 'The Obsidian Span', x: 5240 },
    { name: 'The Crater Rim', x: 6020 }
  ],

  enemies: [
    { t: 'crab', x: 620, r: 70 }, { t: 'boar', x: 980, r: 50 }, { t: 'crab', x: 1230, r: 60 },
    { t: 'snake', x: 1700, r: 60 }, { t: 'panther', x: 2050, r: 50 }, { t: 'boar', x: 2450, r: 45 },
    { t: 'snake', x: 2900, r: 55 }, { t: 'bat', x: 3150, r: 60, y: 190 }, { t: 'panther', x: 3400, r: 45 },
    { t: 'bat', x: 3850, r: 60, y: 195 }, { t: 'snake', x: 4100, r: 50 }, { t: 'bat', x: 4400, r: 60, y: 205 },
    { t: 'boar', x: 4750, r: 45 }, { t: 'panther', x: 5050, r: 45 },
    { t: 'snake', x: 5500, r: 50 }, { t: 'bat', x: 5750, r: 55, y: 200 },
    { t: 'crab', x: 6250, r: 60 }, { t: 'boar', x: 6500, r: 45 },
    { t: 'boss', x: 6420, r: 260 }
  ],

  fruits: [
    { x: 760, y: 280 }, { x: 1340, y: 280 }, { x: 1580, y: 220 }, { x: 2120, y: 212 }, { x: 2400, y: 280 },
    { x: 3180, y: 220 }, { x: 3520, y: 280 }, { x: 3980, y: 220 }, { x: 4600, y: 280 }, { x: 5060, y: 224 },
    { x: 5290, y: 280 }, { x: 6060, y: 280 }
  ],

  rope: { x: 2700, y: 184 },
  lantern: { x: 5060, y: 200 },

  // five emberstones, one per zone: a fire pool that only opens when the swell
  // of lava drops, three heat vents to strike, a cracked basalt seam, a high
  // ledge, and the keeper's wall
  secrets: [
    { id: 'pool', x: 1180, y: 262, label: 'the fire pool' },
    { id: 'drums', x: 2260, y: 246, label: 'the heat vents' },
    { id: 'seam', x: 3980, y: 250, label: 'the basalt seam' },
    { id: 'ledge', x: 4490, y: 182, label: 'the high ledge' },
    { id: 'wall', x: 5480, y: 220, label: "the keeper's wall" }
  ],

  plates: ['ember_shore', 'ember_grove', 'lava_tube', 'obsidian_span', 'crater_rim'],
  grounds: []
};

LEVELS.push(L2);
