// Scene catalogue for Mirror Harbor: three hand-drawn places, each with a
// list of differences. Coordinates live in the panel's own 588x441 space;
// paint.js draws the original, then redraws with the altered details when
// a difference id is in the altered set. Radii are generous on Easy and
// tighter on Hard, so the hunt sharpens as the scenes deepen.

export const PANEL_W = 588;
export const PANEL_H = 441;

export const SCENES = [
  {
    id: 'harbor',
    name: 'Harbor Dawn',
    difficulty: 'Easy',
    seconds: 150,
    blurb: 'Fishing boats, a lighthouse and one very smug cat.',
    differences: [
      { id: 'sun-rays', x: 86, y: 74, r: 46, label: 'the sun lost its rays' },
      { id: 'gull', x: 330, y: 88, r: 34, label: 'a gull flew away' },
      { id: 'lighthouse-stripe', x: 494, y: 168, r: 36, label: 'the lighthouse stripe changed colour' },
      { id: 'boat-flag', x: 196, y: 232, r: 34, label: 'the little boat swapped its flag' },
      { id: 'sail-stripe', x: 356, y: 268, r: 40, label: 'the big sail gained a stripe' },
      { id: 'cottage-window', x: 122, y: 302, r: 34, label: 'a cottage window lit up' },
      { id: 'dock-cat', x: 258, y: 378, r: 36, label: 'a cat appeared on the dock' },
      { id: 'buoy', x: 452, y: 376, r: 34, label: 'the buoy changed colour' },
    ],
  },
  {
    id: 'market',
    name: 'Market Noon',
    difficulty: 'Medium',
    seconds: 180,
    blurb: 'Awnings, apples and a clock that cannot be trusted.',
    differences: [
      { id: 'clock', x: 294, y: 92, r: 38, label: 'the tower clock jumped an hour' },
      { id: 'bunting', x: 150, y: 128, r: 36, label: 'one bunting flag changed colour' },
      { id: 'balloon', x: 508, y: 118, r: 34, label: 'a balloon drifted off' },
      { id: 'awning', x: 118, y: 212, r: 42, label: 'the striped awning lost a stripe' },
      { id: 'sign', x: 452, y: 206, r: 38, label: 'the bakery sign changed its letter' },
      { id: 'lantern', x: 294, y: 196, r: 32, label: 'the middle lantern went out' },
      { id: 'apples', x: 150, y: 322, r: 40, label: 'the apples turned green' },
      { id: 'flowers', x: 448, y: 318, r: 40, label: 'the flower pots swapped colours' },
      { id: 'barrel-cat', x: 300, y: 372, r: 36, label: 'a cat hid behind the barrel' },
      { id: 'pumpkins', x: 500, y: 386, r: 36, label: 'a pumpkin vanished' },
    ],
  },
  {
    id: 'night',
    name: 'Observatory Night',
    difficulty: 'Hard',
    seconds: 210,
    blurb: 'Twelve small changes under a very large sky.',
    differences: [
      { id: 'moon', x: 92, y: 80, r: 42, label: 'the moon changed phase' },
      { id: 'comet', x: 300, y: 70, r: 38, label: 'a comet appeared' },
      { id: 'planet', x: 492, y: 84, r: 38, label: 'the ringed planet lost its ring' },
      { id: 'bright-star', x: 196, y: 138, r: 30, label: 'the brightest star went out' },
      { id: 'dome-slit', x: 352, y: 176, r: 36, label: 'the dome slit opened wider' },
      { id: 'telescope', x: 420, y: 238, r: 38, label: 'the telescope tilted up' },
      { id: 'owl', x: 120, y: 238, r: 34, label: 'the owl opened its eyes' },
      { id: 'window', x: 300, y: 286, r: 34, label: 'a window went dark' },
      { id: 'wreath', x: 398, y: 330, r: 34, label: 'the door wreath changed colour' },
      { id: 'lantern-post', x: 176, y: 336, r: 34, label: 'the path lantern lit up' },
      { id: 'fence-cat', x: 508, y: 368, r: 34, label: 'a cat sat on the fence' },
      { id: 'mushrooms', x: 84, y: 392, r: 34, label: 'the mushrooms grew a third cap' },
    ],
  },
];

export function sceneByIndex(index) {
  return SCENES[Math.max(0, Math.min(SCENES.length - 1, index))];
}

export function differenceAt(scene, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const d of scene.differences) {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r && dist < bestDist) {
      best = d;
      bestDist = dist;
    }
  }
  return best;
}
