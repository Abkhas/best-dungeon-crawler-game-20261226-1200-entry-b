// main.js — GEARWARD: every rich crank door turns the clockwork floor
// toward 4/4 and the flip that steals your stair; poor slip doors keep
// it still for scraps. 3 floors, 36 rooms, 18 relics, 5 monster kinds.
// WASD move, mouse aim, click/space attack, Shift dash, E door/stair,
// Q oil slick, F key-wind, P pause, M mute, R restart. ?seed=N run,
// ?shot=flip|choice|combo|preflip poses screenshot states (real states
// of the shipped game, never composited).
import { drawCrankCounter, crankFloor } from './crank-counter.js';
import { priceCrankDoor, priceSlipDoor, drawDoorTag, drawCrankVaultDoor, drawSlipHatch } from './crank-door-choice.js';
import { rotateFloor, swingFloorArrow } from './room-rotation.js';
import { flipFloor } from './floor-flip.js';
import { descendStair, FLOOR_DARKNESS, MONSTER_HP_SCALE } from './floor-gears.js';
import { spawnMonster, stepMonster } from './monster-ai.js';
import { drawHero, drawMonster } from './monsters-drawn-in-code.js';
import { drawIntentIcon } from './intent-icons.js';
import { dropLoot, drawLoot } from './loot-drops.js';
import { impactStar, damageNumber, aimReticle, hookChain } from './hit-feedback.js';
import { magnetHook, oilSlick, slideOnOil, keyWind, drawSlick } from './gear-changes-fight.js';
import { aimAtCursor, moveHero, swingAttack } from './hero-combat.js';
import { drawMinimap } from './minimap-explored.js';
import { drawHealthPlate, drawInventory } from './hud-health-inventory.js';
import { drawGearRing, drawTiles, drawStairBeacon, drawOldSocket, lanternPool } from './render-room.js';
import { relicForRoom } from './relic-table.js';
import { newRun, WIN_TEXT, LOSE_TEXT } from './save-run.js';
import * as sfx from './sound-synth.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);
let state = newRun(seed);
const keys = {}, mouse = { x: 640, y: 300 };
let t = 0;

function placeMonsters(list, hpScale = 1) {
  state.monsters = list.map(([kind, x, y, hpFrac]) => {
    const m = spawnMonster(kind, x, y, hpScale);
    if (hpFrac) m.hp = Math.max(1, Math.round(m.maxHp * hpFrac));
    return m;
  });
}

function pose(name) {
  state = newRun(seed);
  if (name === 'choice') { // FLOOR 1/3 CRANK 1/4 door choice
    state.floor = 1; state.crank = 1; state.hero.hp = 74;
    state.hero.x = 470; state.hero.y = 380; state.hero.aim = -0.15;
    state.explored = [0, 1, 4]; state.room = 1; state.stairRoom = 11;
    state.inventory = [{ icon: 'hook' }, { icon: 'oil' }, { icon: 'scrap', count: 9 }];
    state.arrowAngle = -0.5;
    placeMonsters([['mite', 330, 300], ['hound', 590, 470, 0.7], ['mite', 430, 500]]);
    state.loot = [dropLoot('scrap', 566, 266), dropLoot('heart', 390, 480), dropLoot('gear', 640, 380)];
    state.showDoors = true;
  } else if (name === 'combo') { // FLOOR 2/3 CRANK 2/4 gear combo
    state.floor = 2; state.crank = 2; state.hero.hp = 62; state.rotation = 1;
    state.hero.x = 430; state.hero.y = 370; state.hero.aim = 0.25;
    state.explored = [0, 1, 2, 4, 5, 8]; state.room = 5; state.stairRoom = 10;
    state.arrowAngle = 0.6;
    placeMonsters([['brute', 640, 330, 0.55], ['hound', 700, 470, 0.4],
      ['mite', 300, 270], ['stalker', 250, 450, 0.8]]);
    state.monsters[1].slide = 0.8;
    state.slicks = [{ x: 690, y: 470, r: 86, t: 6 }];
    state.pit = { x: 800, y: 486 };
    state.hook = { x: 640, y: 330, t: 0.45 };
    state.hookLoot = { x: 560, y: 430 };
    state.ghosts = [{ x: 350, y: 420, t: 0.8 }, { x: 385, y: 398, t: 0.8 }];
    state.loot = [dropLoot('gear', 560, 430), dropLoot('scrap', 500, 280), dropLoot('gem', 330, 480)];
    state.numbers = [{ x: 640, y: 250, dmg: 21, crit: true }, { x: 700, y: 400, dmg: 14 }];
    state.stair = { x: 214, y: 256 }; state.showStair = true;
  } else if (name === 'preflip' || name === 'flip') {
    // matched pair: SAME room/camera/hero anchor; small3 = BEFORE (3/4,
    // stair south-west), cover = AFTER (4/4 FLIP, stair north-east)
    const flip = name === 'flip';
    state.floor = 3; state.crank = flip ? 4 : 3;
    state.hero.hp = flip ? 44 : 48;
    state.hero.x = 430; state.hero.y = 360; state.hero.aim = -0.35;
    state.hero.swingT = 0.2;
    state.explored = [0, 1, 2, 4, 5, 6, 8, 9];
    state.room = 6; state.stairRoom = flip ? 2 : 9;
    state.rotation = flip ? 1 : 0;
    state.arrowAngle = flip ? -0.75 : 2.35; // swung from SW to NE
    state.stairOld = { x: 210, y: 452 };
    state.stair = flip ? { x: 716, y: 246 } : { x: 210, y: 452 };
    state.flipped = flip; state.flipT = flip ? 0.8 : 0;
    state.showStair = true; state.showDoors = 'crank';
    // flip rotates a fresh pack in: same room/hero, monsters swung
    placeMonsters(flip ? [
      ['lancer', 300, 210, 0.75], ['brute', 624, 330, 0.4],
      ['mite', 560, 250], ['hound', 340, 500, 0.65], ['stalker', 700, 470, 0.85],
    ] : [
      ['lancer', 252, 296, 0.75], ['brute', 624, 330, 0.4],
      ['mite', 540, 452], ['hound', 300, 486, 0.65], ['stalker', 668, 452, 0.85],
    ], MONSTER_HP_SCALE[2]);
    state.hook = { x: 624, y: 330, t: 0.45 };
    state.loot = [dropLoot('gear', 462, 496), dropLoot('scrap', 356, 452),
      dropLoot('gem', 596, 486), dropLoot('heart', 330, 392)];
    state.numbers = [{ x: 624, y: 252, dmg: 23, crit: true }, { x: 566, y: 414, dmg: 15 }];
    state.slicks = [{ x: flip ? 240 : 640, y: 500, r: 70, t: 6 }];
    if (flip) state.shockwave = true;
  }
}

function enterRoom() {
  const kinds = ['mite', 'lancer', 'brute', 'hound', 'stalker'];
  const n = 2 + state.floor;
  placeMonsters(Array.from({ length: n }, (_, i) =>
    [kinds[(state.room + i) % 5], 220 + (i * 173) % 600, 230 + (i * 97) % 260]),
    MONSTER_HP_SCALE[state.floor - 1]);
  state.loot = [dropLoot('scrap', 480, 330), dropLoot('heart', 330, 450)];
  state.showDoors = true; state.showStair = state.room === state.stairRoom;
  if (!state.explored.includes(state.room)) state.explored.push(state.room);
}

function openDoor(kind) {
  if (kind === 'crank') {
    const relic = relicForRoom(state.floor, state.room);
    if (!state.relics.includes(relic.id)) state.relics.push(relic.id);
    state.inventory = [...state.inventory.slice(-3), { icon: relic.icon }];
    sfx.ratchetClick();
    if (crankFloor(state)) { flipFloor(state); sfx.flipLurch(); }
    else rotateFloor(state);
  } else {
    state.scraps += 3;
    const s = state.inventory.find(i => i.icon === 'scrap');
    if (s) s.count = state.scraps;
    sfx.lootChime();
  }
  state.room = (state.room + 1) % 12;
  enterRoom();
}

function draw() {
  drawTiles(ctx, state.floor, seed);
  ctx.globalAlpha=0.55; swingFloorArrow(ctx, 500, 428, state.arrowAngle, 150); ctx.globalAlpha=1;
  if (state.pit) {
    ctx.fillStyle = '#02090a'; ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(state.pit.x, state.pit.y, 62, 34, 0, 0, 7);
    ctx.fill(); ctx.stroke();
  }
  for (const s of state.slicks) drawSlick(ctx, s, t);
  if (state.showStair) {
    if (state.flipped) drawOldSocket(ctx, state.stairOld.x, state.stairOld.y, state.stair.x, state.stair.y);
    drawStairBeacon(ctx, state.stair.x, state.stair.y, t);
  }
  if (state.showDoors) {
    // crank vault east with relic glow beyond; slip hatch west
    const relic = relicForRoom(state.floor, state.room);
    if (state.showDoors !== 'crank') {
      drawSlipHatch(ctx, 118, 268, 74, 118);
      drawDoorTag(ctx, 104, 398, priceSlipDoor(3));
    }
    const glow = ctx.createRadialGradient(862, 300, 6, 862, 300, 96);
    glow.addColorStop(0, 'rgba(125,255,106,0.5)'); glow.addColorStop(1, 'rgba(125,255,106,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(862, 300, 96, 0, 7); ctx.fill();
    drawCrankVaultDoor(ctx, 862, 300, state.crank, false);
    drawDoorTag(ctx, 700, 382, priceCrankDoor(relic.name));
  }
  for (const g of state.ghosts) {
    ctx.globalAlpha = 0.35; drawHero(ctx, g.x, g.y, state.hero.aim, t, 0);
    ctx.globalAlpha = 1;
  }
  state.loot.forEach((l, i) => { if (!l.taken) drawLoot(ctx, l, t, i === 0); });
  for (const m of state.monsters) if (m.hp > 0) drawMonster(ctx, m, t + m.phase);
  if (state.hook) {
    hookChain(ctx, state.hero.x + 40, state.hero.y - 10, state.hook.x, state.hook.y);
    impactStar(ctx, state.hook.x, state.hook.y - 6, 30, t);
    if (state.hookLoot) hookChain(ctx, state.hero.x + 40, state.hero.y, state.hookLoot.x, state.hookLoot.y);
  }
  drawHero(ctx, state.hero.x, state.hero.y, state.hero.aim, t, state.hero.swingT);
  for (const m of state.monsters) if (m.hp > 0)
    drawIntentIcon(ctx, m.x, m.y - m.r - 62, m.intent, t + m.phase);
  for (const n of state.numbers) damageNumber(ctx, n.x, n.y, n.dmg, n.crit);
  if (state.shockwave) { // flip dust shockwave ring
    ctx.strokeStyle = 'rgba(255,217,138,0.4)'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.ellipse(512, 360, 330, 180, 0, 0, 7); ctx.stroke();
  }
  lanternPool(ctx, state.hero.x, state.hero.y, FLOOR_DARKNESS[state.floor - 1]);
  drawGearRing(ctx, state.rotation, state.flipT);
  drawMinimap(ctx, state, t);
  drawCrankCounter(ctx, state);
  drawHealthPlate(ctx, state);
  drawInventory(ctx, state);
  if (!params.get('shot')) aimReticle(ctx, mouse.x, mouse.y);
  if (state.won || state.dead || state.paused || state.message) {
    ctx.fillStyle = 'rgba(4,16,15,0.72)'; ctx.fillRect(0, 0, 1024, 640);
    ctx.fillStyle = '#fff3d6'; ctx.font = '900 54px system-ui,sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.won ? WIN_TEXT : state.dead ? LOSE_TEXT
      : state.paused ? 'PAUSED' : state.message, 512, 320);
    ctx.font = 'bold 24px system-ui,sans-serif';
    ctx.fillText(state.won || state.dead ? 'R restart' : 'WASD move · mouse aim · click attack · E door · Q oil · F key-wind', 512, 368);
  }
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
  if (!params.get('shot') && !state.paused && !state.won && !state.dead) {
    state.hero.aim = aimAtCursor(state.hero, mouse);
    moveHero(state, keys, dt);
    for (const m of state.monsters) if (m.hp > 0) {
      stepMonster(m, state.hero, dt); slideOnOil(state, m, dt);
      if (Math.hypot(m.x - state.hero.x, m.y - state.hero.y) < m.r + 30
          && state.hero.hurtT <= 0 && state.hero.dashT <= 0) {
        state.hero.hp -= 6; state.hero.hurtT = 0.7; sfx.hitThunk();
        if (state.hero.hp <= 0) { state.hero.hp = 0; state.dead = true; }
      }
    }
    state.monsters = state.monsters.filter(m => m.hp > 0);
    for (const l of state.loot) if (!l.taken
        && Math.hypot(l.x - state.hero.x, l.y - state.hero.y) < 52) {
      l.taken = true; sfx.lootChime();
      if (l.kind === 'heart') state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 14);
      if (l.kind === 'scrap') state.scraps += 2;
    }
    state.flipT = Math.max(0, state.flipT - dt);
    state.rotateT = Math.max(0, state.rotateT - dt);
    if (state.hook) { state.hook.t -= dt; if (state.hook.t <= 0) state.hook = null; }
    state.numbers = state.numbers.filter(n => (n.y -= dt * 34, true));
    setTimeout(() => { state.numbers = []; }, 900);
  }
  draw();
  requestAnimationFrame(loop);
}

addEventListener('keydown', e => {
  const k = e.key.toLowerCase(); keys[k] = true;
  if (k === ' ') { e.preventDefault(); attack(); }
  if (k === 'shift') state.hero.dashT = 0.15;
  if (k === 'e') {
    if (state.showStair && Math.hypot(state.hero.x - state.stair.x, state.hero.y - state.stair.y) < 90) {
      descendStair(state); if (!state.won) enterRoom(); sfx.gearClunk();
    } else openDoor(state.hero.x > 512 ? 'crank' : 'slip');
  }
  if (k === 'q') oilSlick(state, mouse.x, mouse.y);
  if (k === 'f' && keyWind(state)) sfx.ratchetClick();
  if (k === 'p') state.paused = !state.paused;
  if (k === 'm') sfx.toggleMute();
  if (k === 'r') { state = newRun(seed); enterRoom(); }
});
addEventListener('keyup', e => { keys[e.key.toLowerCase()] = false; });
canvas.addEventListener('mousemove', e => {
  const r = canvas.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) * 1024 / r.width;
  mouse.y = (e.clientY - r.top) * 640 / r.height;
});
function attack() {
  const hits = swingAttack(state);
  if (hits.length) {
    sfx.hitThunk();
    state.numbers = hits.map(h => ({ x: h.m.x, y: h.m.y - h.m.r - 44, dmg: h.dmg, crit: h.crit }));
    const far = state.monsters.find(m => m.hp > 0
      && Math.hypot(m.x - state.hero.x, m.y - state.hero.y) > 150);
    if (far && state.relics.includes('magnet-hook')) magnetHook(state, far);
    for (const h of hits) if (h.m.hp <= 0)
      state.loot.push(dropLoot(Math.random() < 0.4 ? 'heart' : 'scrap', h.m.x, h.m.y));
  }
}
canvas.addEventListener('mousedown', attack);

if (params.get('shot')) pose(params.get('shot')); else enterRoom();
requestAnimationFrame(loop);
