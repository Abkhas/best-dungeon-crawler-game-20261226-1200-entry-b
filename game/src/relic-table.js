// relic-table.js — 18 relics; the first 6 rewrite the fight's shape
// (magnet hook, oil slick, key-wind and friends), the rest bend numbers.
export const RELICS = [
  { id: 'magnet-hook', name: 'MAGNET HOOK', icon: 'hook', rewrite: true, blurb: 'chain pulls loot and light monsters to you' },
  { id: 'oil-slick', name: 'OIL SLICK', icon: 'oil', rewrite: true, blurb: 'thrown slick slides monsters into pits' },
  { id: 'key-wind', name: 'BRASS KEY-WIND', icon: 'key', rewrite: true, blurb: 'rewind one crank pip at HP cost' },
  { id: 'pendulum-arc', name: 'PENDULUM ARC', icon: 'arc', rewrite: true, blurb: 'swing becomes a wide returning arc' },
  { id: 'steam-vent', name: 'STEAM VENT', icon: 'steam', rewrite: true, blurb: 'dash leaves a scalding steam trail' },
  { id: 'cog-shield', name: 'COG SHIELD', icon: 'cog', rewrite: true, blurb: 'orbiting cog blocks and chips' },
  { id: 'ratchet-boots', name: 'RATCHET BOOTS', icon: 'boot', blurb: '+12% move speed' },
  { id: 'boiler-heart', name: 'BOILER HEART', icon: 'heart', blurb: '+20 max HP' },
  { id: 'greased-gloves', name: 'GREASED GLOVES', icon: 'glove', blurb: 'swing 20% faster' },
  { id: 'scrap-lens', name: 'SCRAP LENS', icon: 'lens', blurb: 'loot glints through walls' },
  { id: 'counterweight', name: 'COUNTERWEIGHT', icon: 'weight', blurb: 'knockback doubled' },
  { id: 'mainspring', name: 'MAINSPRING', icon: 'spring', blurb: 'dash recharges twice as fast' },
  { id: 'brass-lantern', name: 'BRASS LANTERN', icon: 'lamp', blurb: 'lantern pool grows' },
  { id: 'oilskin', name: 'OILSKIN COAT', icon: 'coat', blurb: 'oil pits cannot slide you' },
  { id: 'tooth-charm', name: 'TOOTH CHARM', icon: 'tooth', blurb: 'every 4th hit crits' },
  { id: 'escapement', name: 'ESCAPEMENT', icon: 'esc', blurb: 'monsters tick slower near you' },
  { id: 'flywheel', name: 'FLYWHEEL', icon: 'fly', blurb: 'kills spin up attack speed' },
  { id: 'stair-compass', name: 'STAIR COMPASS', icon: 'compass', blurb: 'stair marker never hides' },
];
export const RELIC_COUNT = RELICS.length; // 18
export const FIGHT_REWRITES = RELICS.filter(r => r.rewrite).length; // 6
export function relicForRoom(floor, room) {
  return RELICS[(floor * 7 + room * 3) % RELICS.length];
}
