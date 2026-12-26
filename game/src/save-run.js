// save-run.js — run state, seed, restart; win = escape the gearworks
// with relics after 3 floors, lose = HP 0. Both reachable and named.
import { generateFloor } from './floor-gears.js';

export function newRun(seed = 7) {
  return {
    seed, floor: 1, room: 0, crank: 0, rotation: 0, arrowAngle: -Math.PI / 4,
    hero: { x: 430, y: 360, hp: 80, maxHp: 80, aim: -0.4, swingT: 0, dashT: 0, hurtT: 0 },
    monsters: [], loot: [], slicks: [], ghosts: [], numbers: [],
    inventory: [{ icon: 'hook' }, { icon: 'oil' }, { icon: 'key' }, { icon: 'scrap', count: 9 }],
    scraps: 9, relics: ['magnet-hook', 'oil-slick', 'key-wind'],
    explored: [0], stairRoom: 11, stair: { x: 196, y: 452 }, stairOld: { x: 196, y: 452 },
    flipped: false, flipT: 0, rotateT: 0, hook: null, won: false, dead: false,
    paused: false, message: '', floorData: generateFloor(1, seed),
  };
}
export const WIN_TEXT = 'ESCAPED THE GEARWORKS';
export const LOSE_TEXT = 'THE FLOOR KEEPS YOU';
