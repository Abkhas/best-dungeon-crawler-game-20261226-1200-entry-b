// floor-gears.js — 3 floors of 12 rooms on giant gears; each floor
// darker, denser, tougher. Seeded so ?seed=N reproduces a run.
export const FLOORS = 3;
export const ROOMS_PER_FLOOR = 12; // 3 x 12 = 36 rooms
export const ROOM_COUNT = FLOORS * ROOMS_PER_FLOOR;

export function seededRandom(seed) {
  let s = (seed >>> 0) || 7;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function generateFloor(floor, seed) {
  const rnd = seededRandom(seed * 31 + floor * 977);
  const rooms = [];
  for (let i = 0; i < ROOMS_PER_FLOOR; i++) {
    rooms.push({
      index: i,
      gx: i % 4, gy: Math.floor(i / 4),
      monsters: 2 + Math.floor(rnd() * 3) + (floor - 1),
      oilPit: floor === 3 && i % 3 === 0,
      explored: i === 0,
      cleared: false,
    });
  }
  return { floor, rooms, stairRoom: 11, rotation: 0 };
}

export function descendStair(state) {
  if (state.floor >= FLOORS) { state.won = true; return 'escaped'; }
  state.floor += 1;
  state.crank = 0;
  state.room = 0;
  return 'descended';
}

export const FLOOR_DARKNESS = [0.86, 0.92, 0.97]; // lantern thins per floor
export const MONSTER_HP_SCALE = [1, 1.35, 1.8];
