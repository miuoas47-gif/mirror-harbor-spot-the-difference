// Canvas painting for Mirror Harbor. Every scene is drawn from primitives
// (no images, no network): paintScene(ctx, sceneId, altered) draws the
// original when altered is empty and the changed twin when it holds the
// scene's difference ids, so the two panels can never drift apart except
// exactly where a difference says they should.

function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function poly(ctx, points, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function cloud(ctx, x, y, s, fill) {
  ellipse(ctx, x, y, 42 * s, 17 * s, fill);
  ellipse(ctx, x - 28 * s, y + 5 * s, 28 * s, 13 * s, fill);
  ellipse(ctx, x + 30 * s, y + 5 * s, 30 * s, 14 * s, fill);
  ellipse(ctx, x + 2 * s, y - 11 * s, 26 * s, 15 * s, fill);
}

function gull(ctx, x, y, s) {
  ctx.strokeStyle = '#33566b';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

function cat(ctx, x, y, s, fur) {
  ellipse(ctx, x, y, 17 * s, 12 * s, fur); // body
  circle(ctx, x + 15 * s, y - 11 * s, 10 * s, fur); // head
  poly(ctx, [[x + 8 * s, y - 18 * s], [x + 11 * s, y - 28 * s], [x + 16 * s, y - 19 * s]], fur);
  poly(ctx, [[x + 17 * s, y - 19 * s], [x + 22 * s, y - 28 * s], [x + 24 * s, y - 17 * s]], fur);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 15 * s, y - 2 * s);
  ctx.quadraticCurveTo(x - 28 * s, y - 16 * s, x - 22 * s, y - 28 * s);
  ctx.stroke();
  circle(ctx, x + 18 * s, y - 12 * s, 1.8 * s, '#17303f');
}

function windowPane(ctx, x, y, w, h, lit) {
  rect(ctx, x - 3, y - 3, w + 6, h + 6, '#5d4230');
  rect(ctx, x, y, w, h, lit ? '#ffd98a' : '#9fc6d4');
  line(ctx, x + w / 2, y, x + w / 2, y + h, '#5d4230', 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, '#5d4230', 3);
  if (lit) circle(ctx, x + w / 2, y + h / 2, w * 0.85, 'rgba(255,217,138,0.20)');
}

function tree(ctx, x, y, s, leaf, trunk) {
  rect(ctx, x - 5 * s, y - 44 * s, 10 * s, 46 * s, trunk);
  circle(ctx, x, y - 72 * s, 34 * s, leaf);
  circle(ctx, x - 26 * s, y - 52 * s, 24 * s, leaf);
  circle(ctx, x + 26 * s, y - 52 * s, 24 * s, leaf);
  circle(ctx, x - 10 * s, y - 84 * s, 7 * s, 'rgba(255,255,255,0.18)');
}

/* ---------------- Harbor Dawn ---------------- */

function paintHarbor(ctx, alt) {
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#7ec3dd');
  sky.addColorStop(0.55, '#cdeaf0');
  sky.addColorStop(1, '#ffe3b3');
  rect(ctx, 0, 0, 588, 441, sky);

  // Sun, with rays in the original only.
  if (!alt.has('sun-rays')) {
    ctx.strokeStyle = '#f2b04e';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(86 + Math.cos(a) * 44, 74 + Math.sin(a) * 44);
      ctx.lineTo(86 + Math.cos(a) * 60, 74 + Math.sin(a) * 60);
      ctx.stroke();
    }
  }
  circle(ctx, 86, 74, 36, '#ffd34e');
  circle(ctx, 86, 74, 29, '#ffe89a');

  cloud(ctx, 250, 62, 0.9, 'rgba(255,255,255,0.92)');
  cloud(ctx, 430, 46, 0.7, 'rgba(255,255,255,0.85)');
  cloud(ctx, 540, 104, 0.6, 'rgba(255,255,255,0.8)');
  gull(ctx, 268, 118, 0.8);
  gull(ctx, 392, 132, 0.65);
  if (!alt.has('gull')) gull(ctx, 330, 88, 1.05);

  // Distant headland and sea.
  poly(ctx, [[0, 268], [150, 218], [300, 252], [588, 232], [588, 300], [0, 300]], '#7fae9b');
  const sea = ctx.createLinearGradient(0, 288, 0, 441);
  sea.addColorStop(0, '#3d8fa8');
  sea.addColorStop(1, '#1d5f7a');
  rect(ctx, 0, 288, 588, 153, sea);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const waves = [[40, 330], [150, 352], [300, 338], [420, 356], [90, 402], [340, 408], [500, 414], [210, 424]];
  for (const [x, y] of waves) {
    ctx.beginPath();
    ctx.arc(x, y, 16, Math.PI * 1.08, Math.PI * 1.62);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 30, y, 16, Math.PI * 1.08, Math.PI * 1.62);
    ctx.stroke();
  }
  ellipse(ctx, 86, 330, 34, 7, 'rgba(255,211,78,0.45)');
  ellipse(ctx, 86, 356, 24, 6, 'rgba(255,211,78,0.35)');

  // Lighthouse on its rock (right).
  poly(ctx, [[446, 300], [548, 300], [528, 338], [464, 338]], '#6b7c86');
  poly(ctx, [[472, 292], [522, 292], [514, 168], [480, 168]], '#f6f1e3');
  poly(ctx, [[477, 252], [517, 252], [515, 222], [479, 222]], '#d94f3d');
  poly(ctx, [[481, 196], [513, 196], [512, 168], [482, 168]], alt.has('lighthouse-stripe') ? '#2e7f9e' : '#d94f3d');
  rect(ctx, 474, 150, 46, 18, '#33566b');
  poly(ctx, [[470, 152], [524, 152], [497, 122]], '#d94f3d');
  circle(ctx, 497, 159, 8, '#ffd98a');
  windowPane(ctx, 490, 262, 14, 18, true);

  // Cottages (left shore).
  rect(ctx, 34, 282, 150, 58, '#8a6a4a');
  rect(ctx, 52, 238, 74, 52, '#f3e2c2');
  poly(ctx, [[44, 240], [134, 240], [89, 206]], '#b3543e');
  rect(ctx, 104, 214, 12, 24, '#8a6a4a');
  windowPane(ctx, 66, 254, 20, 24, true);
  rect(ctx, 132, 252, 62, 42, '#e8d3ae');
  poly(ctx, [[126, 254], [200, 254], [163, 228]], '#7a4a3a');
  windowPane(ctx, 112, 292, 20, 22, alt.has('cottage-window'));
  rect(ctx, 156, 268, 18, 26, '#5d4230');
  tree(ctx, 222, 292, 0.85, '#4e9a5f', '#5d4230');

  // Little fishing boat with flag (centre-left).
  line(ctx, 196, 286, 196, 214, '#5d4230', 5);
  poly(ctx, [[200, 218], [200, 272], [238, 272]], '#f6f1e3');
  poly(ctx, [[192, 226], [192, 272], [164, 272]], '#f2b04e');
  poly(ctx, [[196, 214], [196, 232], [222, 223]], alt.has('boat-flag') ? '#2e9e8f' : '#d94f3d');
  poly(ctx, [[146, 288], [248, 288], [230, 316], [164, 316]], '#b3543e');
  rect(ctx, 146, 282, 102, 9, '#7a4a3a');
  circle(ctx, 182, 300, 7, '#f6f1e3');
  circle(ctx, 210, 300, 7, '#f6f1e3');

  // Big sailboat (centre-right).
  line(ctx, 356, 316, 356, 206, '#5d4230', 6);
  poly(ctx, [[362, 212], [362, 306], [428, 306]], '#ffffff');
  if (alt.has('sail-stripe')) poly(ctx, [[362, 252], [362, 278], [400, 278], [382, 252]], '#d94f3d');
  poly(ctx, [[350, 222], [350, 306], [296, 306]], '#cdeaf0');
  poly(ctx, [[356, 206], [356, 222], [380, 214]], '#f2b04e');
  poly(ctx, [[292, 318], [434, 318], [410, 348], [316, 348]], '#2e6b8a');
  rect(ctx, 292, 311, 142, 10, '#17303f');
  circle(ctx, 336, 332, 7, '#ffd98a');
  circle(ctx, 368, 332, 7, '#ffd98a');
  circle(ctx, 400, 332, 7, '#ffd98a');

  // Dock, crates and (sometimes) a cat.
  rect(ctx, 0, 388, 330, 14, '#7a5a3a');
  for (let x = 8; x < 330; x += 34) rect(ctx, x, 388, 4, 14, '#5d4230');
  rect(ctx, 36, 402, 12, 39, '#5d4230');
  rect(ctx, 170, 402, 12, 39, '#5d4230');
  rect(ctx, 300, 402, 12, 39, '#5d4230');
  rect(ctx, 66, 356, 40, 32, '#c98d4e');
  line(ctx, 66, 356, 106, 388, '#8a5f2e', 4);
  line(ctx, 106, 356, 66, 388, '#8a5f2e', 4);
  rect(ctx, 112, 366, 32, 22, '#a8743c');
  circle(ctx, 128, 358, 11, '#e2574c');
  circle(ctx, 146, 360, 9, '#f2b04e');
  if (alt.has('dock-cat')) cat(ctx, 258, 376, 1.05, '#e8913d');

  // Buoy bobbing at right.
  ellipse(ctx, 452, 392, 30, 7, 'rgba(255,255,255,0.35)');
  poly(ctx, [[434, 384], [470, 384], [460, 356], [444, 356]], alt.has('buoy') ? '#57c785' : '#e2574c');
  rect(ctx, 434, 370, 36, 7, '#f6f1e3');
  circle(ctx, 452, 350, 7, '#ffd34e');
}

/* ---------------- Market Noon ---------------- */

function stall(ctx, x, y, awningA, awningB, striped) {
  rect(ctx, x, y, 150, 96, '#e8d3ae');
  rect(ctx, x + 8, y + 58, 134, 14, '#8a5f2e');
  // Awning: alternating stripes, or one stripe quietly missing.
  for (let i = 0; i < 6; i++) {
    const sx = x - 8 + i * 28;
    const fill = striped && i === 3 ? awningA : i % 2 ? awningB : awningA;
    poly(ctx, [[sx, y - 34], [sx + 28, y - 34], [sx + 22, y], [sx + 6, y]], fill);
  }
  line(ctx, x + 6, y, x + 6, y + 96, '#5d4230', 6);
  line(ctx, x + 144, y, x + 144, y + 96, '#5d4230', 6);
}

function paintMarket(ctx, alt) {
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#6fc3e7');
  sky.addColorStop(1, '#dff3f7');
  rect(ctx, 0, 0, 588, 441, sky);
  circle(ctx, 548, 52, 27, '#ffd34e');
  circle(ctx, 548, 52, 21, '#ffe89a');
  cloud(ctx, 110, 54, 0.8, 'rgba(255,255,255,0.95)');
  cloud(ctx, 420, 40, 0.65, 'rgba(255,255,255,0.9)');

  // Town houses behind the stalls.
  const houses = [
    [0, 150, 120, '#f3d9b0', '#b3543e'], [112, 132, 110, '#f6e7c8', '#7a4a3a'],
    [366, 138, 112, '#f0d3a8', '#b3543e'], [470, 152, 118, '#f6e7c8', '#8a5a3a'],
  ];
  for (const [x, y, w, wall, roof] of houses) {
    rect(ctx, x, y, w, 150, wall);
    poly(ctx, [[x - 6, y], [x + w + 6, y], [x + w / 2, y - 42]], roof);
    windowPane(ctx, x + 18, y + 26, 22, 28, false);
    windowPane(ctx, x + w - 40, y + 26, 22, 28, false);
  }

  // Clock tower (centre).
  rect(ctx, 252, 120, 84, 196, '#e8cfa0');
  poly(ctx, [[244, 122], [344, 122], [294, 58]], '#33566b');
  circle(ctx, 294, 92, 30, '#f6f1e3');
  ctx.strokeStyle = '#33566b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(294, 92, 30, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 294 + Math.cos(a) * 23, 92 + Math.sin(a) * 23, 2.4, '#33566b');
  }
  line(ctx, 294, 92, 294, 74, '#17303f', 5); // minute hand up
  const hourAngle = alt.has('clock') ? -0.5 : 2.2; // 1 o'clock vs 7-ish
  line(ctx, 294, 92, 294 + Math.sin(hourAngle) * 16, 92 - Math.cos(hourAngle) * 16, '#17303f', 6);
  circle(ctx, 294, 92, 4, '#d94f3d');
  windowPane(ctx, 282, 150, 24, 32, false);
  rect(ctx, 278, 258, 32, 58, '#5d4230');

  // Bunting strung across the square.
  const buntCols = ['#e2574c', '#f2b04e', '#57c785', '#3d8fa8', '#e88bb0'];
  for (const [x1, y1, x2, y2] of [[16, 104, 252, 132], [336, 132, 572, 100]]) {
    ctx.strokeStyle = '#5d4230';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2);
    ctx.stroke();
    for (let i = 1; i < 9; i++) {
      const t = i / 9;
      const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
      const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 34) + t * t * y2;
      let fill = buntCols[i % buntCols.length];
      if (alt.has('bunting') && x1 === 16 && i === 5) fill = '#7a4fd9';
      poly(ctx, [[bx - 9, by], [bx + 9, by], [bx, by + 20]], fill);
    }
  }

  // Balloon (original only).
  if (!alt.has('balloon')) {
    ellipse(ctx, 508, 104, 21, 26, '#e2574c');
    ellipse(ctx, 500, 94, 7, 11, 'rgba(255,255,255,0.45)');
    poly(ctx, [[502, 128], [514, 128], [508, 138]], '#b3543e');
    ctx.strokeStyle = '#5d4230';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(508, 138);
    ctx.quadraticCurveTo(498, 158, 506, 178);
    ctx.stroke();
  }

  // Cobblestone square.
  rect(ctx, 0, 356, 588, 85, '#c9b18c');
  ctx.strokeStyle = 'rgba(122,90,58,0.45)';
  ctx.lineWidth = 2;
  for (let y = 372; y < 441; y += 18) line(ctx, 0, y, 588, y, 'rgba(122,90,58,0.45)', 2);
  for (let x = 24; x < 588; x += 52) line(ctx, x, 356, x - 14, 441, 'rgba(122,90,58,0.35)', 2);

  // Left stall: apples.
  stall(ctx, 36, 246, '#d94f3d', '#f6f1e3', alt.has('awning'));
  rect(ctx, 52, 316, 132, 34, '#a8743c');
  const appleFill = alt.has('apples') ? '#7fc24e' : '#d94f3d';
  for (let i = 0; i < 7; i++) {
    const ax = 70 + i * 17;
    circle(ctx, ax, 322, 10, appleFill);
    line(ctx, ax, 314, ax + 3, 306, '#4e7a3a', 3);
  }
  for (let i = 0; i < 6; i++) circle(ctx, 78 + i * 17, 308, 10, appleFill);
  circle(ctx, 92, 368, 13, '#f2b04e');
  circle(ctx, 122, 372, 11, '#e88bb0');

  // Right stall: flowers and the bakery sign above it.
  stall(ctx, 402, 246, '#2e7f9e', '#f6f1e3', false);
  rect(ctx, 414, 182, 76, 40, '#5d4230');
  rect(ctx, 419, 187, 66, 30, '#f3e2c2');
  ctx.fillStyle = '#b3543e';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(alt.has('sign') ? 'P' : 'B', 452, 212);
  rect(ctx, 418, 316, 132, 34, '#a8743c');
  const potCols = alt.has('flowers') ? ['#e88bb0', '#f2b04e', '#e2574c'] : ['#e2574c', '#e88bb0', '#f2b04e'];
  for (let i = 0; i < 3; i++) {
    const fx = 448 + i * 38;
    poly(ctx, [[fx - 13, 330], [fx + 13, 330], [fx + 9, 350], [fx - 9, 350]], '#b3543e');
    line(ctx, fx, 330, fx, 308, '#4e7a3a', 4);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 9, 302 + Math.sin(a) * 9, 7, potCols[i]);
    }
    circle(ctx, fx, 302, 5, '#fff3c4');
  }

  // Centre lantern post and barrel (with a hidden cat, altered).
  line(ctx, 294, 356, 294, 210, '#33566b', 7);
  line(ctx, 262, 222, 326, 222, '#33566b', 6);
  for (const lx of [262, 294, 326]) {
    const lit = !(alt.has('lantern') && lx === 294);
    line(ctx, lx, 222, lx, 234, '#33566b', 3);
    rect(ctx, lx - 11, 234, 22, 28, '#33566b');
    rect(ctx, lx - 7, 238, 14, 20, lit ? '#ffd98a' : '#5d7482');
    if (lit) circle(ctx, lx, 248, 20, 'rgba(255,217,138,0.22)');
  }
  // Barrels at the foot of the post.
  for (const bx of [252, 330]) {
    rect(ctx, bx, 356, 40, 48, '#a8743c');
    rect(ctx, bx, 366, 40, 6, '#5d4230');
    rect(ctx, bx, 388, 40, 6, '#5d4230');
    ellipse(ctx, bx + 20, 356, 20, 6, '#c98d4e');
  }
  if (alt.has('barrel-cat')) cat(ctx, 302, 388, 0.95, '#4a4a55');

  // Pumpkins bottom-right; one vanishes when altered.
  const pumpkins = alt.has('pumpkins') ? [[478, 402, 20], [540, 408, 16]] : [[478, 402, 20], [512, 396, 17], [544, 406, 15]];
  for (const [px, py, pr] of pumpkins) {
    ellipse(ctx, px, py, pr, pr * 0.82, '#e8913d');
    ctx.strokeStyle = 'rgba(160,90,30,0.7)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(px, py, pr * 0.55, pr * 0.8, 0, 0, Math.PI * 2);
    ctx.stroke();
    rect(ctx, px - 3, py - pr * 0.95, 6, 9, '#4e7a3a');
  }
  tree(ctx, 206, 356, 0.8, '#57a75f', '#5d4230');
  tree(ctx, 382, 356, 0.7, '#4e9a5f', '#5d4230');
}

/* ---------------- Observatory Night ---------------- */

function star(ctx, x, y, r, fill) {
  poly(ctx, [[x, y - r], [x + r * 0.28, y - r * 0.28], [x + r, y], [x + r * 0.28, y + r * 0.28],
    [x, y + r], [x - r * 0.28, y + r * 0.28], [x - r, y], [x - r * 0.28, y - r * 0.28]], fill);
}

function paintNight(ctx, alt) {
  const sky = ctx.createLinearGradient(0, 0, 0, 441);
  sky.addColorStop(0, '#0d1b3a');
  sky.addColorStop(0.6, '#1d3260');
  sky.addColorStop(1, '#33507e');
  rect(ctx, 0, 0, 588, 441, sky);

  // Fixed starfield (same in both panels, seeded by position).
  let seed = 1234567;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 130; i++) {
    const x = rand() * 588;
    const y = rand() * 300;
    circle(ctx, x, y, rand() * 1.7 + 0.6, `rgba(255,255,255,${0.45 + rand() * 0.55})`);
  }
  if (!alt.has('bright-star')) star(ctx, 196, 138, 15, '#fff3c4');
  star(ctx, 420, 150, 9, '#dcebf0');
  star(ctx, 70, 196, 8, '#dcebf0');

  // Moon: full in the original, crescent when altered.
  circle(ctx, 92, 80, 40, 'rgba(255,243,196,0.18)');
  circle(ctx, 92, 80, 30, '#f6ecc8');
  circle(ctx, 80, 70, 6, '#e3d3a8');
  circle(ctx, 102, 92, 8, '#e3d3a8');
  circle(ctx, 98, 64, 4, '#e3d3a8');
  if (alt.has('moon')) circle(ctx, 112, 68, 27, '#14264c');

  // Comet appears only when altered.
  if (alt.has('comet')) {
    const tail = ctx.createLinearGradient(268, 48, 322, 82);
    tail.addColorStop(0, 'rgba(159,211,217,0)');
    tail.addColorStop(1, 'rgba(220,251,255,0.9)');
    poly(ctx, [[322, 74], [322, 92], [262, 42]], tail);
    circle(ctx, 322, 83, 10, '#eafcff');
    circle(ctx, 322, 83, 17, 'rgba(159,211,217,0.35)');
  }

  // Ringed planet; the ring vanishes when altered.
  if (!alt.has('planet')) {
    ctx.strokeStyle = '#e8c98a';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(492, 84, 46, 14, -0.28, 0, Math.PI * 2);
    ctx.stroke();
  }
  circle(ctx, 492, 84, 26, '#e8a87c');
  ctx.save();
  ctx.beginPath();
  ctx.arc(492, 84, 26, 0, Math.PI * 2);
  ctx.clip();
  rect(ctx, 466, 74, 52, 8, '#d98a5a');
  rect(ctx, 466, 90, 52, 7, '#f0bc94');
  ctx.restore();

  // Hills and ground.
  poly(ctx, [[0, 330], [140, 292], [300, 322], [460, 296], [588, 326], [588, 441], [0, 441]], '#1c3a34');
  rect(ctx, 0, 384, 588, 57, '#17302a');
  poly(ctx, [[330, 441], [392, 356], [424, 356], [470, 441]], '#8a7a5c'); // path

  // Pine trees.
  for (const [x, y, s] of [[48, 368, 1], [150, 352, 0.8], [540, 360, 0.95], [240, 366, 0.65]]) {
    rect(ctx, x - 4 * s, y - 18 * s, 8 * s, 20 * s, '#3a2c20');
    poly(ctx, [[x - 26 * s, y - 14 * s], [x + 26 * s, y - 14 * s], [x, y - 62 * s]], '#1f4d3a');
    poly(ctx, [[x - 20 * s, y - 44 * s], [x + 20 * s, y - 44 * s], [x, y - 86 * s]], '#27634a');
  }

  // Owl on a branch; eyes shut in the original, open when altered.
  line(ctx, 66, 262, 176, 248, '#3a2c20', 8);
  ellipse(ctx, 120, 232, 21, 27, '#8a6a4a');
  ellipse(ctx, 120, 240, 14, 18, '#e8d3ae');
  poly(ctx, [[104, 212], [110, 196], [118, 210]], '#8a6a4a');
  poly(ctx, [[122, 210], [132, 196], [136, 214]], '#8a6a4a');
  if (alt.has('owl')) {
    circle(ctx, 112, 226, 7, '#fff3c4');
    circle(ctx, 128, 226, 7, '#fff3c4');
    circle(ctx, 112, 226, 3.4, '#17303f');
    circle(ctx, 128, 226, 3.4, '#17303f');
  } else {
    line(ctx, 106, 226, 118, 226, '#3a2c20', 3.5);
    line(ctx, 122, 226, 134, 226, '#3a2c20', 3.5);
  }
  poly(ctx, [[116, 234], [124, 234], [120, 241]], '#f2b04e');

  // Observatory building with dome.
  rect(ctx, 252, 252, 196, 118, '#d9c9a8');
  rect(ctx, 252, 252, 196, 14, '#b3543e');
  ctx.fillStyle = '#7fa8b8';
  ctx.beginPath();
  ctx.arc(350, 252, 86, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(23,48,63,0.35)';
  ctx.lineWidth = 3;
  for (const dx of [-56, -28, 28, 56]) {
    ctx.beginPath();
    ctx.arc(350 + dx * 0.4, 252, 86 - Math.abs(dx) * 0.55, Math.PI, 0);
    ctx.stroke();
  }
  // Dome slit: narrow in the original, wide when altered.
  const slitW = alt.has('dome-slit') ? 44 : 20;
  rect(ctx, 350 - slitW / 2, 168, slitW, 86, '#10222e');
  rect(ctx, 350 - slitW / 2, 168, slitW, 8, '#33566b');

  // Telescope poking from the slit; tilts up when altered.
  ctx.save();
  ctx.translate(392, 252);
  ctx.rotate(alt.has('telescope') ? -0.85 : -0.45);
  rect(ctx, 0, -11, 86, 22, '#b3543e');
  rect(ctx, 74, -14, 16, 28, '#f2b04e');
  rect(ctx, -14, -7, 16, 14, '#33566b');
  ctx.restore();
  line(ctx, 392, 262, 372, 306, '#33566b', 7);
  line(ctx, 392, 262, 414, 306, '#33566b', 7);

  windowPane(ctx, 282, 272, 30, 36, !alt.has('window'));
  windowPane(ctx, 330, 272, 30, 36, true);
  // Door with wreath.
  rect(ctx, 382, 300, 40, 70, '#5d4230');
  circle(ctx, 414, 338, 4, '#f2b04e');
  ctx.strokeStyle = alt.has('wreath') ? '#e88bb0' : '#3f8a4f';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(402, 326, 15, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, 402 + Math.cos(a) * 15, 326 + Math.sin(a) * 15, 3.6, alt.has('wreath') ? '#fff3c4' : '#e2574c');
  }

  // Path lantern: dark in the original, lit when altered.
  line(ctx, 176, 384, 176, 322, '#10222e', 7);
  rect(ctx, 162, 298, 28, 34, '#10222e');
  rect(ctx, 167, 303, 18, 24, alt.has('lantern-post') ? '#ffd98a' : '#3d5a6b');
  poly(ctx, [[158, 300], [194, 300], [176, 284]], '#10222e');
  if (alt.has('lantern-post')) circle(ctx, 176, 315, 34, 'rgba(255,217,138,0.25)');

  // Fence with (sometimes) a cat.
  for (let x = 452; x < 588; x += 26) {
    rect(ctx, x, 356, 9, 52, '#5d4a34');
    poly(ctx, [[x, 356], [x + 9, 356], [x + 4.5, 346]], '#5d4a34');
  }
  rect(ctx, 448, 368, 140, 8, '#6e583e');
  rect(ctx, 448, 392, 140, 8, '#6e583e');
  if (alt.has('fence-cat')) cat(ctx, 508, 356, 0.95, '#2c2c38');

  // Mushrooms bottom-left; a third cap when altered.
  const caps = alt.has('mushrooms') ? [[62, 404, 17], [92, 412, 13], [116, 402, 11]] : [[62, 404, 17], [94, 412, 13]];
  for (const [mx, my, mr] of caps) {
    rect(ctx, mx - 5, my, 10, 18, '#f3e2c2');
    ctx.fillStyle = '#d94f3d';
    ctx.beginPath();
    ctx.arc(mx, my + 2, mr, Math.PI, 0);
    ctx.fill();
    circle(ctx, mx - mr * 0.4, my - mr * 0.45, 3, '#f6f1e3');
    circle(ctx, mx + mr * 0.35, my - mr * 0.6, 2.6, '#f6f1e3');
  }
  // Fireflies.
  for (const [x, y] of [[210, 396], [262, 414], [470, 424], [130, 428]]) {
    circle(ctx, x, y, 6, 'rgba(255,227,140,0.30)');
    circle(ctx, x, y, 2.4, '#ffe38c');
  }
}

export function paintScene(ctx, sceneId, altered) {
  ctx.clearRect(0, 0, 588, 441);
  if (sceneId === 'harbor') paintHarbor(ctx, altered);
  else if (sceneId === 'market') paintMarket(ctx, altered);
  else paintNight(ctx, altered);
}
