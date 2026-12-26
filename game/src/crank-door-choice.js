// crank-door-choice.js — every door previews its price before opening.
// Crank vault: relic beyond, +1 CRANK toward the flip. Slip hatch:
// scraps and safety, NO CRANK, floor stays still. Icon-first tags so
// icon+number survives at 384 wide even when words die.
import { drawToothPip } from './crank-counter.js';

export function priceCrankDoor(relicName) {
  return { kind: 'crank', crank: 1, label: `+1 CRANK`, sub: relicName };
}
export function priceSlipDoor(scraps) {
  return { kind: 'slip', crank: 0, label: `+${scraps} SCRAPS`, sub: 'NO CRANK' };
}

export function drawDoorTag(ctx, x, y, price) {
  const w = 232, h = 62;
  ctx.fillStyle = 'rgba(6,24,26,0.94)';
  ctx.strokeStyle = price.kind === 'crank' ? '#e0a038' : '#7fd4c1';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
  if (price.kind === 'crank') drawToothPip(ctx, x + 30, y + 31, 17, true, false);
  else {
    ctx.fillStyle = '#7fd4c1';
    ctx.beginPath(); ctx.moveTo(x + 14, y + 44); ctx.lineTo(x + 30, y + 16);
    ctx.lineTo(x + 46, y + 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0d2a30'; ctx.font = '900 20px system-ui,sans-serif';
    ctx.textAlign = 'center'; ctx.fillText('S', x + 30, y + 40);
  }
  ctx.textAlign = 'left'; ctx.fillStyle = '#fff3d6';
  ctx.font = '900 27px system-ui,sans-serif';
  ctx.fillText(price.label, x + 56, y + 32);
  ctx.font = 'bold 18px system-ui,sans-serif';
  ctx.fillStyle = price.kind === 'crank' ? '#ffd98a' : '#a8e8d8';
  ctx.fillText(price.sub, x + 56, y + 55);
}

// The crank vault: a big brass disc with the same 4 pip holes as the
// counter plate, crank handle swung by the current count.
export function drawCrankVaultDoor(ctx, cx, cy, crank, open) {
  ctx.save(); ctx.translate(cx, cy);
  ctx.fillStyle = open ? '#0a3438' : '#123a3e';
  ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(224,160,56,0.5)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 - Math.PI / 2;
    drawToothPip(ctx, Math.cos(a) * 34, Math.sin(a) * 34, 11, i < crank, false);
  }
  const ha = -0.8 + crank * 1.1;
  ctx.strokeStyle = '#ffe0b0'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(ha) * 44, Math.sin(ha) * 44); ctx.stroke();
  ctx.fillStyle = '#ffe0b0';
  ctx.beginPath(); ctx.arc(Math.cos(ha) * 50, Math.sin(ha) * 50, 10, 0, 7); ctx.fill();
  ctx.restore();
}

export function drawSlipHatch(ctx, x, y, w, h) {
  ctx.fillStyle = '#0a2e30'; ctx.strokeStyle = '#7fd4c1'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(127,212,193,0.55)'; ctx.lineWidth = 3;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(x + (w / 4) * i, y + 6);
    ctx.lineTo(x + (w / 4) * i, y + h - 6); ctx.stroke();
  }
}
