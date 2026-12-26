// monsters-drawn-in-code.js — all sprites drawn in code, no external
// assets. Cool steel/teal bodies, pale rims, black outlines; the hero is
// the only warm shape. Hero >=96px with winding key + magnet-hook arm.
export function outline(ctx) { ctx.strokeStyle = '#02090a'; ctx.lineWidth = 4; ctx.stroke(); }

export function drawHero(ctx, x, y, aim, t, swinging) {
  ctx.save(); ctx.translate(x, y);
  // winding key on the back (signature silhouette)
  ctx.save(); ctx.rotate(Math.sin(t * 2) * 0.25);
  ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(0, -52); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-17, -64, 17, 12, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(17, -64, 17, 12, 0, 0, 7); ctx.stroke();
  ctx.restore();
  // legs mid-stride
  ctx.strokeStyle = '#7a3b12'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, 26); ctx.lineTo(-18, 52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, 26); ctx.lineTo(22, 48); ctx.stroke();
  // body: warm rust coat, near-white core
  ctx.fillStyle = '#d96f26';
  ctx.beginPath(); ctx.ellipse(0, 2, 30, 38, 0, 0, 7); ctx.fill(); outline(ctx);
  ctx.fillStyle = '#ffe0b0';
  ctx.beginPath(); ctx.ellipse(0, 6, 17, 24, 0, 0, 7); ctx.fill();
  // head + brass cap
  ctx.fillStyle = '#ffedc9';
  ctx.beginPath(); ctx.arc(0, -40, 19, 0, 7); ctx.fill(); outline(ctx);
  ctx.fillStyle = '#e0a038';
  ctx.beginPath(); ctx.arc(0, -48, 19, Math.PI, 0); ctx.fill(); outline(ctx);
  ctx.strokeStyle = '#7a3b12'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-19, -44); ctx.lineTo(19, -44); ctx.stroke();
  ctx.fillStyle = '#b8f1e8'; ctx.strokeStyle = '#2a1a05'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-7, -40, 7, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(8, -40, 7, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#20242a';
  ctx.beginPath(); ctx.arc(-7, -40, 2.6, 0, 7); ctx.arc(8, -40, 2.6, 0, 7); ctx.fill();
  // magnet-hook arm toward aim (oversized horseshoe magnet)
  const ax = Math.cos(aim), ay = Math.sin(aim);
  ctx.strokeStyle = '#d96f26'; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(14, -6); ctx.lineTo(14 + ax * 34, -6 + ay * 34); ctx.stroke();
  ctx.save(); ctx.translate(16 + ax * 48, -6 + ay * 48); ctx.rotate(aim + Math.PI / 2);
  ctx.strokeStyle = '#c63b2e'; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.arc(0, 0, 17, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
  ctx.fillStyle = '#f2f2f2';
  ctx.fillRect(-24, -4, 14, 13); ctx.fillRect(10, -4, 14, 13);
  ctx.restore();
  if (swinging > 0) {
    ctx.strokeStyle = 'rgba(255,224,176,0.8)'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(0, 0, 74, aim - 1.1, aim + 0.5); ctx.stroke();
  }
  ctx.restore();
}

export function drawMonster(ctx, m, t) {
  ctx.save(); ctx.translate(m.x, m.y);
  const flash = m.flash > 0;
  const body = flash ? '#ffffff' : null;
  if (m.kind === 'mite') {
    ctx.fillStyle = body || '#3f7d86';
    ctx.beginPath(); ctx.ellipse(0, 0, 27, 21, 0, 0, 7); ctx.fill(); outline(ctx);
    ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(0, -32); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -40, 13, 8, 0, 0, 7); ctx.stroke();
    ctx.fillStyle = '#b8f1e8';
    ctx.beginPath(); ctx.arc(-9, -3, 5, 0, 7); ctx.arc(9, -3, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#16323a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(s * 20, -6 + i * 9);
      ctx.lineTo(s * 36, 2 + i * 10 + Math.sin(t * 14 + i) * 4); ctx.stroke();
    }
  } else if (m.kind === 'lancer') {
    // tall clock-hand silhouette, bright pendulum face
    ctx.fillStyle = body || '#2e5f6e';
    ctx.beginPath(); ctx.moveTo(0, -78); ctx.lineTo(17, 30); ctx.lineTo(-17, 30);
    ctx.closePath(); ctx.fill(); outline(ctx);
    ctx.fillStyle = '#e8f6f2';
    ctx.beginPath(); ctx.arc(0, -34, 21, 0, 7); ctx.fill(); outline(ctx);
    ctx.strokeStyle = '#16323a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, -50); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(12, -27); ctx.stroke();
    ctx.fillStyle = '#e0a038';
    ctx.beginPath(); ctx.arc(0, 44, 13, 0, 7); ctx.fill(); outline(ctx);
  } else if (m.kind === 'brute') {
    ctx.fillStyle = body || '#35606b';
    ctx.beginPath(); ctx.ellipse(0, 4, 50, 44, 0, 0, 7); ctx.fill(); outline(ctx);
    ctx.fillStyle = '#22444e';
    ctx.beginPath(); ctx.ellipse(0, 12, 32, 28, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#ffb340';
    ctx.beginPath(); ctx.arc(0, 10, 14 + Math.sin(t * 5) * 2, 0, 7); ctx.fill();
    ctx.fillStyle = '#b8f1e8';
    ctx.beginPath(); ctx.arc(-17, -26, 6, 0, 7); ctx.arc(17, -26, 6, 0, 7); ctx.fill();
    ctx.strokeStyle = '#16323a'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-44, 6); ctx.lineTo(-64, 34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(44, 6); ctx.lineTo(64, 30); ctx.stroke();
    ctx.fillStyle = 'rgba(220,240,240,0.5)';
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 34, -52 - (t * 30 % 18), 8, 0, 7); ctx.fill(); }
  } else if (m.kind === 'hound') {
    ctx.fillStyle = body || '#2c5563';
    ctx.beginPath(); ctx.ellipse(0, 0, 44, 25, 0, 0, 7); ctx.fill(); outline(ctx);
    // gear jaw head
    ctx.save(); ctx.translate(42, -8); ctx.rotate(t * 3);
    ctx.fillStyle = '#7fa8b0';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, r = i % 2 ? 15 : 21;
      const px = Math.cos(a) * r, py = Math.sin(a) * r; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.closePath(); ctx.fill(); outline(ctx); ctx.restore();
    ctx.fillStyle = '#b8f1e8';
    ctx.beginPath(); ctx.arc(40, -12, 5, 0, 7); ctx.fill();
    ctx.strokeStyle = '#16323a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (const lx of [-28, -12, 18, 32]) {
      ctx.beginPath(); ctx.moveTo(lx, 18); ctx.lineTo(lx + Math.sin(t * 12 + lx) * 7, 42); ctx.stroke();
    }
    ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-42, -6); ctx.quadraticCurveTo(-62, -26, -52, -42); ctx.stroke();
  } else { // stalker
    ctx.fillStyle = body || '#1d4049';
    ctx.beginPath(); ctx.moveTo(0, -52); ctx.quadraticCurveTo(34, -20, 28, 42);
    ctx.lineTo(-28, 42); ctx.quadraticCurveTo(-34, -20, 0, -52);
    ctx.fill(); outline(ctx);
    ctx.fillStyle = '#07181c';
    ctx.beginPath(); ctx.ellipse(0, -26, 16, 19, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#7fd4c1';
    ctx.beginPath(); ctx.arc(-6, -28, 4, 0, 7); ctx.arc(6, -28, 4, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(20,20,16,0.85)';
    ctx.beginPath(); ctx.ellipse(0, 48, 34, 9, 0, 0, 7); ctx.fill();
  }
  // HP pips
  const frac = Math.max(0, m.hp / m.maxHp);
  ctx.fillStyle = 'rgba(2,9,10,0.8)'; ctx.fillRect(-26, -m.r - 34, 52, 9);
  ctx.fillStyle = frac > 0.4 ? '#7fd4c1' : '#ffb340';
  ctx.fillRect(-24, -m.r - 32, 48 * frac, 5);
  ctx.restore();
}
