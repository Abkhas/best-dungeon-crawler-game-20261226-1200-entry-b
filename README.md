# GEARWARD

[![make.fun](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200.svg)](https://make.fun/c/best-dungeon-crawler-game-20261226-1200)
[![rank](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/Abkhas/best-dungeon-crawler-game-20261226-1200-entry-b/rank.svg)](https://make.fun/c/best-dungeon-crawler-game-20261226-1200)
[![reward](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/Abkhas/best-dungeon-crawler-game-20261226-1200-entry-b/reward.svg)](https://make.fun/c/best-dungeon-crawler-game-20261226-1200)

**GEARWARD — every rich crank door turns the clockwork floor toward 4/4
and the flip that steals your stair, poor slip doors keep it still for
scraps: 3 floors, 36 rooms, 18 relics, 5 monster kinds, a magnet hook
that rewrites the fight.**

A complete original top-down dungeon crawler in a brass-and-teal
clockwork crypt. Rooms sit on giant gears inside a gear-tooth ring.
Each room offers a priced choice: the **crank vault** (+1 CRANK, a relic
beyond the brass disc) or the **slip hatch** (+3 scraps, NO CRANK). The
giant **CRANK x/4** counter and the tooth pips engraved on the vault
door always agree. Every crank rotates the floor — doors change walls,
the brass floor arrow swings, the minimap turns against its fixed north.
At **4/4 the floor FLIPS**: the stair relocates across the room, its old
socket left dashed and empty, and a fresh pack rotates in. Descend 3
floors and escape the gearworks to win; fall to HP 0 and the floor
keeps you.

Gear changes the fight, visibly: **Magnet Hook** chains pull loot and
light monsters to you (and drag you to brutes), **Oil Slick** slides
monsters into pits, **Brass Key-Wind** rewinds one crank pip at HP
cost. 18 relics total (6 fight-rewrites), 5 monster kinds (Windup Mite
swarm, Pendulum Lancer clock-hand dasher, Boiler Brute, Cog Hound
gear-jaw roller, Oil Stalker flanker) with intent icons telegraphing
every behaviour, floors darker, denser and tougher as they go.

## Play

Open `game/index.html` in desktop Chrome (static files, no network, no
build step), or serve the repo with `node serve.ts` and open
http://localhost:8080.

- **WASD / arrows** move (238 px/s), **mouse** aim, **click / space** attack
- **Shift** dash (i-frames), **E** open priced door / take stair
- **Q** throw oil slick, **F** key-wind (rewind one crank pip, -8 HP)
- **P** pause, **M** mute, **R** restart
- `?seed=N` reproduces a run; `?shot=flip|choice|combo|preflip&seed=7` poses screenshot states

## Structure — one file, one job

`game/src/` holds single-job modules named for what they do:
`crank-counter` (crankFloor, the giant CRANK x/4 plate),
`crank-door-choice` (priceCrankDoor / priceSlipDoor, icon-first tags,
the pip-engraved vault disc), `room-rotation` (rotateFloor,
swingFloorArrow), `floor-flip` (flipFloor, relocateStair),
`floor-gears` (generateFloor, descendStair; 3x12=36 rooms),
`hero-combat` (swingAttack, aimAtCursor), `monster-ai` (5 behaviours),
`gear-changes-fight` (magnetHook, oilSlick, keyWind), `relic-table`
(18 relics), `minimap-explored`, `hud-health-inventory`, `loot-drops`,
`hit-feedback`, `intent-icons`, `render-room`, `monsters-drawn-in-code`,
`sound-synth`, `save-run`, `main`.

All sprites, tiles and sounds are drawn/synthesised in code — no
external assets. Palette: deep teal `#07181c`/`#0d2a30` ambient, brass
`#e0a038` gear ring / pips / frames only, warm amber lantern pool and
hero core `#ffe0b0`, bone-cyan `#b8f1e8` stair. Pace: hero 238 px/s,
swing 70ms windup / 130ms active / 210ms recovery, dash 150ms with
220ms i-frames, hit-stun 180ms, floor rotation 480ms.

MIT licensed. Original names, art and sounds throughout.
