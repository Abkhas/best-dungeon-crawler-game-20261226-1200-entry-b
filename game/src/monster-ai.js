// monster-ai.js — 5 original clockwork-crypt kinds, distinct silhouette,
// scale and behaviour. Intent icons telegraph every behaviour in a still.
export const MONSTER_KINDS = [
  { id: 'mite', name: 'Windup Mite', hp: 18, speed: 120, r: 26, intent: 'chase' },
  { id: 'lancer', name: 'Pendulum Lancer', hp: 34, speed: 70, r: 34, intent: 'dash' },
  { id: 'brute', name: 'Boiler Brute', hp: 90, speed: 42, r: 48, intent: 'slam' },
  { id: 'hound', name: 'Cog Hound', hp: 40, speed: 105, r: 36, intent: 'roll' },
  { id: 'stalker', name: 'Oil Stalker', hp: 30, speed: 95, r: 32, intent: 'flank' },
];
export const MONSTER_KIND_COUNT = MONSTER_KINDS.length; // 5

export function spawnMonster(kindId, x, y, hpScale = 1) {
  const k = MONSTER_KINDS.find(m => m.id === kindId);
  return { kind: kindId, x, y, hp: Math.round(k.hp * hpScale), maxHp: Math.round(k.hp * hpScale),
    r: k.r, intent: k.intent, vx: 0, vy: 0, flash: 0, slide: 0, phase: Math.random() * 7 };
}

export function stepMonster(m, hero, dt) {
  const dx = hero.x - m.x, dy = hero.y - m.y;
  const d = Math.hypot(dx, dy) || 1;
  const k = MONSTER_KINDS.find(v => v.id === m.kind);
  let tx = dx / d, ty = dy / d;
  if (m.kind === 'stalker') { const px = -ty, py = tx; tx += px * 0.7; ty += py * 0.7; }
  if (m.kind === 'lancer' && d < 260) m.intent = 'dash'; else m.intent = k.intent;
  const sp = k.speed * (m.slide > 0 ? 2.6 : 1);
  m.vx += (tx * sp - m.vx) * Math.min(1, dt * 3);
  m.vy += (ty * sp - m.vy) * Math.min(1, dt * 3);
  m.x += m.vx * dt; m.y += m.vy * dt;
  m.flash = Math.max(0, m.flash - dt * 6);
  m.slide = Math.max(0, m.slide - dt);
}
