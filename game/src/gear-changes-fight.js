// gear-changes-fight.js — gear that changes a fight, visibly:
// Magnet Hook chains pull loot and light monsters to you (or drag you
// to brutes), Oil Slick slides monsters into pits, Brass Key-Wind
// rewinds one crank pip at HP cost with a ghost trail.
export const HERO_SPEED = 238; // px/s
export const SWING = { windupMs: 70, activeMs: 130, recoveryMs: 210 };
export const DASH = { ms: 150, iframesMs: 220 };
export const HIT_STUN_MS = 180;

export function magnetHook(state, target) {
  state.hook = { x: target.x, y: target.y, t: 0.45 };
  if (target.kind === 'brute') { // drag hero toward the brute
    state.hero.x += (target.x - state.hero.x) * 0.35;
    state.hero.y += (target.y - state.hero.y) * 0.35;
  } else { // pull monster / loot to the hero
    target.x += (state.hero.x - target.x) * 0.55;
    target.y += (state.hero.y - target.y) * 0.55;
    if (target.hp !== undefined) target.flash = 1;
  }
}

export function oilSlick(state, x, y) {
  state.slicks.push({ x, y, r: 74, t: 6 });
}

export function slideOnOil(state, m, dt) {
  for (const s of state.slicks) {
    if (Math.hypot(m.x - s.x, m.y - s.y) < s.r) {
      m.slide = 0.9;
      m.x += m.vx * dt * 2.2; m.y += m.vy * dt * 2.2;
      return true;
    }
  }
  return false;
}

export function keyWind(state) {
  if (state.crank <= 0 || state.hero.hp <= 10) return false;
  state.crank -= 1;
  state.hero.hp -= 8;
  state.ghosts.push({ x: state.hero.x, y: state.hero.y, t: 0.8 });
  return true;
}

export function drawSlick(ctx, s, t) {
  ctx.save(); ctx.translate(s.x, s.y);
  ctx.fillStyle = 'rgba(16,16,12,0.92)';
  ctx.strokeStyle = 'rgba(127,212,193,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 0, s.r, s.r * 0.52, 0.2, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(224,106,255,0.55)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(-8, -4, s.r * 0.55, s.r * 0.26, 0.2, 0.4, 2.6); ctx.stroke();
  ctx.restore();
}
