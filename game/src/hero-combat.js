// hero-combat.js — WASD move, mouse aim, click/space attack lands where
// aimed, shift dash with i-frames. Pace fast, room never drags.
import { HERO_SPEED, SWING } from './gear-changes-fight.js';

export function aimAtCursor(hero, mouse) {
  return Math.atan2(mouse.y - hero.y, mouse.x - hero.x);
}

export function moveHero(state, keys, dt) {
  const h = state.hero;
  let dx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
  let dy = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  const d = Math.hypot(dx, dy) || 1;
  const sp = HERO_SPEED * (h.dashT > 0 ? 2.6 : 1);
  h.x = Math.max(120, Math.min(904, h.x + dx / d * sp * dt * (dx || dy ? 1 : 0)));
  h.y = Math.max(170, Math.min(520, h.y + dy / d * sp * dt * (dx || dy ? 1 : 0)));
  h.dashT = Math.max(0, h.dashT - dt);
  h.swingT = Math.max(0, h.swingT - dt);
  h.hurtT = Math.max(0, h.hurtT - dt);
}

export function swingAttack(state) {
  const h = state.hero;
  if (h.swingT > 0) return [];
  h.swingT = (SWING.windupMs + SWING.activeMs + SWING.recoveryMs) / 1000;
  const hits = [];
  for (const m of state.monsters) {
    const d = Math.hypot(m.x - h.x, m.y - h.y);
    const a = Math.atan2(m.y - h.y, m.x - h.x);
    let da = Math.abs(a - h.aim); if (da > Math.PI) da = Math.PI * 2 - da;
    if (d < 128 + m.r && da < 1.15) {
      const dmg = 14 + Math.floor(Math.random() * 9);
      m.hp -= dmg; m.flash = 1;
      m.x += Math.cos(a) * 26; m.y += Math.sin(a) * 26; // knockback
      hits.push({ m, dmg, crit: dmg >= 21 });
    }
  }
  return hits;
}
