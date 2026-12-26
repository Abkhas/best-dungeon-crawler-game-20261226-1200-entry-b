// loot-drops.js — loot on the floor: >=44px pieces, black outline,
// off-palette glint, floating label whose icon matches the lit
// inventory slot. Magnet hook drags loot sliding toward the hero.
export const LOOT_KINDS = {
  scrap: { color: '#ffd23e', label: 'SCRAP' },
  heart: { color: '#ff5d8f', label: 'HEART' },
  gear: { color: '#7dff6a', label: 'GEAR' },
  gem: { color: '#e06aff', label: 'GEM' },
};

export function dropLoot(kind, x, y) {
  return { kind, x, y, vx: 0, vy: 0, taken: false, phase: Math.random() * 7 };
}

export function drawLoot(ctx, loot, t, showLabel) {
  const c = LOOT_KINDS[loot.kind];
  ctx.save(); ctx.translate(loot.x, loot.y + Math.sin(t * 3 + loot.phase) * 3);
  ctx.fillStyle = c.color; ctx.strokeStyle = '#02090a'; ctx.lineWidth = 4;
  if (loot.kind === 'heart') {
    ctx.beginPath(); ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-30, -2, -16, -26, 0, -12);
    ctx.bezierCurveTo(16, -26, 30, -2, 0, 22); ctx.fill(); ctx.stroke();
  } else if (loot.kind === 'gear') {
    ctx.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 17 : 24;
      const px = Math.cos(a) * r, py = Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0d2a30'; ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill();
  } else if (loot.kind === 'gem') {
    ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(20, -6); ctx.lineTo(0, 26);
    ctx.lineTo(-20, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-20, -6); ctx.lineTo(20, -6); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-22, 16); ctx.lineTo(-8, -18); ctx.lineTo(14, -22);
    ctx.lineTo(24, 8); ctx.lineTo(4, 20); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // glint sparkle
  const g = 0.6 + 0.4 * Math.sin(t * 6 + loot.phase);
  ctx.strokeStyle = `rgba(255,255,255,${g})`; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(16, -30); ctx.lineTo(16, -14);
  ctx.moveTo(8, -22); ctx.lineTo(24, -22); ctx.stroke();
  ctx.restore();
  if (showLabel) {
    ctx.font = '900 21px system-ui,sans-serif'; ctx.textAlign = 'center';
    const w = ctx.measureText(c.label).width + 34;
    ctx.fillStyle = 'rgba(6,24,26,0.92)'; ctx.strokeStyle = c.color; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.roundRect(loot.x - w / 2, loot.y - 72, w, 32, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c.color; ctx.beginPath(); ctx.arc(loot.x - w / 2 + 17, loot.y - 56, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff3d6'; ctx.fillText(c.label, loot.x + 9, loot.y - 48);
  }
}
