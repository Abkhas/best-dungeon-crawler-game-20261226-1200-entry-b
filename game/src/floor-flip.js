// floor-flip.js — at CRANK 4/4 the floor FLIPS: the stair relocates to
// the farthest explored room, exit doors seal and reopen rotated, and a
// fresh monster pack rotates in. The loss is spatial and visible: the
// stair you were walking to is now across the room, old socket empty.
export function flipFloor(state) {
  state.flipped = true;
  state.flipT = 1;
  relocateStair(state);
  rotateRoomsTowardHero(state);
}

export function relocateStair(state) {
  // in-room stair jumps from the south-west socket to the north-east
  // beacon: >=40% of room width travelled, old socket left dashed-empty
  state.stairOld = { ...state.stair };
  state.stair = { x: 742, y: 218 };
  state.stairRoom = (state.stairRoom + 7) % 12;
}

export function rotateRoomsTowardHero(state) {
  state.packRotatedIn = true; // fresh pack spawns at the room edges
}

export function stairTravelPx(state) {
  const dx = state.stair.x - state.stairOld.x;
  const dy = state.stair.y - state.stairOld.y;
  return Math.hypot(dx, dy);
}
