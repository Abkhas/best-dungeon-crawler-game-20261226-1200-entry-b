// intent-icons.js — >=32px telegraphs over monster heads so a still
// frame reads as tactics: chase chevrons, dash line, slam burst, roll
// spiral, flank hook.
export function drawIntentIcon(ctx, x, y, intent, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 4) * 3);
  ctx.fillStyle = 'rgba(6,24,26,0.9)';
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, 0, 17, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#ffb340'; ctx.fillStyle = '#ffb340'; ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (intent === 'chase' || intent === 'dash') {
    for (const o of [-7, 3]) {
      ctx.beginPath(); ctx.moveTo(o - 5, -8); ctx.lineTo(o + 5, 0); ctx.lineTo(o - 5, 8); ctx.stroke();
    }
  } else if (intent === 'slam') {
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * 4, Math.sin(a) * 4);
      ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12); ctx.stroke(); }
  } else if (intent === 'roll') {
    ctx.beginPath(); ctx.arc(0, 0, 10, 0.4, 5.4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, -3); ctx.lineTo(13, 6); ctx.lineTo(4, 5); ctx.closePath(); ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(0, 2, 10, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(14, 9); ctx.lineTo(5, 8); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
