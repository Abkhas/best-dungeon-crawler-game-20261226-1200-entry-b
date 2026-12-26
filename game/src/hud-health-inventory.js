// hud-health-inventory.js — HP plate with segmented bar + scrap count,
// 4 inventory tiles 60x60 icons only, newest gear brass-glow raised.
export function drawHealthPlate(ctx, state) {
  const x = 788, y = 16, w = 220, h = 84;
  ctx.fillStyle = 'rgba(6,24,26,0.92)';
  ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff5d8f';
  ctx.beginPath(); ctx.moveTo(x + 26, y + 40);
  ctx.bezierCurveTo(x + 6, y + 22, x + 16, y + 6, x + 26, y + 16);
  ctx.bezierCurveTo(x + 36, y + 6, x + 46, y + 22, x + 26, y + 40);
  ctx.fill();
  ctx.fillStyle = '#fff3d6'; ctx.font = '900 36px system-ui,sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`HP ${state.hero.hp}/${state.hero.maxHp}`, x + 52, y + 40);
  const segs = 8, filled = Math.round(state.hero.hp / state.hero.maxHp * segs);
  for (let i = 0; i < segs; i++) {
    ctx.fillStyle = i < filled ? '#ff5d8f' : '#2a3438';
    ctx.strokeStyle = '#02090a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x + 14 + i * 24, y + 50, 20, 14, 3);
    ctx.fill(); ctx.stroke();
  }
}

const ICON_DRAW = {
  hook(ctx) { ctx.strokeStyle = '#c63b2e'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(0, 2, 15, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
    ctx.fillStyle = '#f2f2f2'; ctx.fillRect(-21, -2, 11, 11); ctx.fillRect(10, -2, 11, 11); },
  oil(ctx) { ctx.fillStyle = '#7dff6a';
    ctx.beginPath(); ctx.moveTo(0, -20); ctx.quadraticCurveTo(16, 2, 12, 12);
    ctx.quadraticCurveTo(0, 22, -12, 12); ctx.quadraticCurveTo(-16, 2, 0, -20); ctx.fill(); },
  key(ctx) { ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(-12, 0, 11, 8, 0, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(12, 0, 11, 8, 0, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 20); ctx.stroke(); },
  cog(ctx) { ctx.fillStyle = '#7fa8b0'; ctx.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 13 : 19;
      const px = Math.cos(a) * r, py = Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0d2a30'; ctx.beginPath(); ctx.arc(0, 0, 7, 0, 7); ctx.fill(); },
  scrap(ctx) { ctx.fillStyle = '#ffd23e'; ctx.beginPath();
    ctx.moveTo(-16, 12); ctx.lineTo(-6, -14); ctx.lineTo(10, -16);
    ctx.lineTo(17, 6); ctx.lineTo(3, 15); ctx.closePath(); ctx.fill(); },
  heart(ctx) { ctx.fillStyle = '#ff5d8f'; ctx.beginPath(); ctx.moveTo(0, 18);
    ctx.bezierCurveTo(-24, -2, -13, -21, 0, -10);
    ctx.bezierCurveTo(13, -21, 24, -2, 0, 18); ctx.fill(); },
};

export function drawInventory(ctx, state) {
  const x = 744, y = 548;
  state.inventory.forEach((item, i) => {
    const tx = x + i * 66, newest = i === state.inventory.length - 1;
    ctx.fillStyle = newest ? '#3a2a08' : 'rgba(6,24,26,0.92)';
    ctx.strokeStyle = newest ? '#ffb340' : '#7a6428';
    ctx.lineWidth = newest ? 4 : 2.5;
    ctx.beginPath(); ctx.roundRect(tx, y - (newest ? 5 : 0), 60, 60, 10);
    ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(tx + 30, y + 30 - (newest ? 5 : 0));
    (ICON_DRAW[item.icon] || ICON_DRAW.cog)(ctx);
    ctx.restore();
    if (item.count) {
      ctx.fillStyle = '#fff3d6'; ctx.font = '900 19px system-ui,sans-serif';
      ctx.textAlign = 'right'; ctx.fillText(String(item.count), tx + 55, y + 55);
    }
  });
}
