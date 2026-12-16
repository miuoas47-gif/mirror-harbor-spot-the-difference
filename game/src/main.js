// Mirror Harbor game state and interaction: two panels, one set of
// differences, a countdown, hints, streak scoring and a keyboard spyglass.
// Screenshot presets (?shot=cover|market|night|complete) freeze a mid-hunt
// moment with markers on both panels and several differences still hiding,
// which is exactly the state the cover screenshot needs to show.

import { SCENES, sceneByIndex, differenceAt, PANEL_W, PANEL_H } from './scenes.js';
import { paintScene } from './paint.js';
import { playFound, playMiss, playHint, playWin, playLose } from './audio.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('left-canvas');
const rightCanvas = $('right-canvas');

const state = {
  sceneIndex: 0,
  found: new Set(),
  score: 0,
  streak: 1,
  hints: 3,
  misses: 0,
  secondsLeft: 150,
  playing: true,
  paused: false,
  hintId: null,
  hintUntil: 0,
  missMark: null, // {x, y, panel, until}
  spyglass: { x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  lastTick: performance.now(),
};

function scene() {
  return sceneByIndex(state.sceneIndex);
}

function alteredSet() {
  return new Set(scene().differences.map((d) => d.id));
}

function formatTime(s) {
  const m = Math.floor(s / 60);
  const r = Math.max(0, Math.ceil(s % 60));
  return `${m}:${String(r === 60 ? 59 : r).padStart(2, '0')}`;
}

function setMessage(text) {
  $('msg').textContent = text;
}

function updateHud() {
  const total = scene().differences.length;
  const found = state.found.size;
  $('found').textContent = `${found} / ${total}`;
  $('left').textContent = `${total - found} LEFT`;
  $('timer').textContent = formatTime(state.secondsLeft);
  $('timer').style.color = state.secondsLeft <= 20 ? '#ff9a8a' : '#fff';
  $('score').textContent = String(state.score);
  $('streak').textContent = `×${state.streak}`;
  $('bar').style.width = `${Math.max(0, (state.secondsLeft / scene().seconds) * 100)}%`;
  $('hint').textContent = `Hint (H) · ${state.hints}`;
  $('hint').disabled = state.hints <= 0 || !state.playing;
  document.querySelectorAll('.scene-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === state.sceneIndex);
  });
  $('dots').innerHTML = scene().differences
    .map((d) => (state.found.has(d.id) ? '<span>●</span>' : '<span class="off">○</span>'))
    .join('');
}

function drawMarker(ctx, d, now) {
  const pulse = 1 + Math.sin(now / 260) * 0.06;
  ctx.strokeStyle = '#e2574c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(d.x, d.y, Math.min(d.r, 34) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#fff3c4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(d.x, d.y, Math.min(d.r, 34) * pulse + 4, 0, Math.PI * 2);
  ctx.stroke();
  // Check badge at the ring's top-right.
  const bx = d.x + Math.min(d.r, 34) * 0.72;
  const by = d.y - Math.min(d.r, 34) * 0.72;
  ctx.fillStyle = '#57c785';
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 5, by);
  ctx.lineTo(bx - 1.5, by + 4);
  ctx.lineTo(bx + 5.5, by - 4.5);
  ctx.stroke();
}

function drawPanel(canvas, altered, now) {
  const ctx = canvas.getContext('2d');
  paintScene(ctx, scene().id, altered ? alteredSet() : new Set());
  for (const d of scene().differences) {
    if (state.found.has(d.id)) drawMarker(ctx, d, now);
  }
  if (state.hintId && now < state.hintUntil) {
    const d = scene().differences.find((x) => x.id === state.hintId);
    if (d) {
      ctx.strokeStyle = '#ffd34e';
      ctx.lineWidth = 4;
      ctx.setLineDash([9, 7]);
      ctx.beginPath();
      ctx.arc(d.x, d.y, 52 + Math.sin(now / 180) * 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  if (state.missMark && now < state.missMark.until && state.missMark.altered === altered) {
    const { x, y } = state.missMark;
    ctx.strokeStyle = '#e2574c';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 14, y - 14);
    ctx.lineTo(x + 14, y + 14);
    ctx.moveTo(x + 14, y - 14);
    ctx.lineTo(x - 14, y + 14);
    ctx.stroke();
  }
  if (state.spyglass.visible) {
    const { x, y } = state.spyglass;
    ctx.strokeStyle = 'rgba(255,243,196,0.95)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 42, y); ctx.lineTo(x - 18, y);
    ctx.moveTo(x + 18, y); ctx.lineTo(x + 42, y);
    ctx.moveTo(x, y - 42); ctx.lineTo(x, y - 18);
    ctx.moveTo(x, y + 18); ctx.lineTo(x, y + 42);
    ctx.stroke();
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(8,20,28,0.55)';
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('PAUSED', PANEL_W / 2, PANEL_H / 2);
  }
}

function draw(now) {
  drawPanel(leftCanvas, false, now);
  drawPanel(rightCanvas, true, now);
}

function startScene(index, keepScore) {
  state.sceneIndex = index;
  state.found = new Set();
  state.streak = 1;
  state.hints = 3;
  state.misses = 0;
  state.secondsLeft = scene().seconds;
  state.playing = true;
  state.paused = false;
  state.hintId = null;
  state.missMark = null;
  if (!keepScore) state.score = 0;
  $('overlay').classList.remove('show');
  setMessage(`${scene().name} — ${scene().blurb} Find ${scene().differences.length} differences!`);
  updateHud();
}

function finishScene(won) {
  state.playing = false;
  const total = scene().differences.length;
  const found = state.found.size;
  if (won) {
    const bonus = Math.round(state.secondsLeft) * 5;
    state.score += bonus;
    playWin();
    const stars = state.misses === 0 && state.hints === 3 ? 3 : state.misses <= 3 ? 2 : 1;
    $('stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    $('card-title').textContent = `${scene().name} complete!`;
    $('card-text').textContent =
      `All ${total} differences found with ${formatTime(state.secondsLeft)} to spare ` +
      `(+${bonus} time bonus). Score ${state.score}.`;
  } else {
    playLose();
    $('stars').textContent = '☆☆☆';
    $('card-title').textContent = 'Time up!';
    $('card-text').textContent =
      `You found ${found} of ${total} in ${scene().name}. The rings show your finds — try again!`;
  }
  $('next').textContent = state.sceneIndex < SCENES.length - 1 ? 'Next scene →' : 'Back to Harbor Dawn';
  $('overlay').classList.add('show');
  updateHud();
}

function guess(x, y, altered) {
  if (!state.playing || state.paused) return;
  const d = differenceAt(scene(), x, y);
  if (d && !state.found.has(d.id)) {
    state.found.add(d.id);
    const points = 100 * state.streak;
    state.score += points;
    playFound(state.streak);
    state.streak = Math.min(8, state.streak + 1);
    const left = scene().differences.length - state.found.size;
    setMessage(left > 0 ? `Found it — ${d.label}! +${points}. ${left} still hiding…` : `Found it — ${d.label}! +${points}.`);
    if (state.hintId === d.id) state.hintId = null;
    updateHud();
    if (left === 0) finishScene(true);
  } else if (d && state.found.has(d.id)) {
    setMessage('Already marked — keep hunting!');
  } else {
    state.misses += 1;
    state.streak = 1;
    state.secondsLeft = Math.max(0, state.secondsLeft - 5);
    state.missMark = { x, y, altered, until: performance.now() + 650 };
    playMiss();
    setMessage('No difference there — −5 seconds. Streak reset.');
    updateHud();
    if (state.secondsLeft <= 0) finishScene(false);
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hints <= 0) return;
  const remaining = scene().differences.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hints -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 50);
  playHint();
  setMessage('Hint: watch the dashed gold ring (−50).');
  updateHud();
}

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

leftCanvas.addEventListener('click', (e) => { const p = panelPoint(e, leftCanvas); guess(p.x, p.y, false); });
rightCanvas.addEventListener('click', (e) => { const p = panelPoint(e, rightCanvas); guess(p.x, p.y, true); });
$('hint').addEventListener('click', useHint);
$('restart').addEventListener('click', () => startScene(state.sceneIndex, true));
$('again').addEventListener('click', () => startScene(state.sceneIndex, true));
$('next').addEventListener('click', () => startScene((state.sceneIndex + 1) % SCENES.length, true));
document.querySelectorAll('.scene-btn').forEach((btn) => {
  btn.addEventListener('click', () => startScene(Number(btn.dataset.scene), true));
});

window.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 6 : 22;
  if (e.key.startsWith('Arrow')) {
    state.spyglass.visible = true;
    if (e.key === 'ArrowLeft') state.spyglass.x = Math.max(0, state.spyglass.x - step);
    if (e.key === 'ArrowRight') state.spyglass.x = Math.min(PANEL_W, state.spyglass.x + step);
    if (e.key === 'ArrowUp') state.spyglass.y = Math.max(0, state.spyglass.y - step);
    if (e.key === 'ArrowDown') state.spyglass.y = Math.min(PANEL_H, state.spyglass.y + step);
    e.preventDefault();
  } else if (e.key === 'Enter' || e.key === ' ') {
    state.spyglass.visible = true;
    guess(state.spyglass.x, state.spyglass.y, true);
    e.preventDefault();
  } else if (e.key === 'h' || e.key === 'H') useHint();
  else if (e.key === 'r' || e.key === 'R') startScene(state.sceneIndex, true);
  else if (e.key === 'p' || e.key === 'P') {
    state.paused = !state.paused;
    setMessage(state.paused ? 'Paused — press P to resume.' : 'Back to the hunt!');
  } else if (['1', '2', '3'].includes(e.key)) startScene(Number(e.key) - 1, true);
});

function loop(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (state.playing && !state.paused && !state.frozen) {
    state.secondsLeft -= dt;
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      updateHud();
      finishScene(false);
    } else if (Math.floor(state.secondsLeft) !== Math.floor(state.secondsLeft + dt)) {
      updateHud();
    }
  }
  draw(now);
  requestAnimationFrame(loop);
}

/* Screenshot presets: a frozen mid-hunt, markers on both panels,
   several differences still unfound, counter showing how many remain. */
function applyShotPreset(name) {
  const presets = {
    cover: { scene: 0, found: 4, score: 650, streak: 4, seconds: 97, hints: 3 },
    market: { scene: 1, found: 5, score: 1400, streak: 5, seconds: 121, hints: 2, hint: 'lantern' },
    night: { scene: 2, found: 6, score: 2300, streak: 6, seconds: 148, hints: 2, spyglass: { x: 176, y: 336 } },
    complete: { scene: 0, found: 8, score: 1850, streak: 8, seconds: 64, hints: 3 },
  };
  const preset = presets[name];
  if (!preset) return false;
  startScene(preset.scene, false);
  state.found = new Set(scene().differences.slice(0, preset.found).map((d) => d.id));
  state.score = preset.score;
  state.streak = preset.streak;
  state.secondsLeft = preset.seconds;
  state.hints = preset.hints;
  state.frozen = true;
  if (preset.hint) {
    state.hintId = preset.hint;
    state.hintUntil = performance.now() + 60000;
  }
  if (preset.spyglass) {
    state.spyglass = { ...preset.spyglass, visible: true };
  }
  const left = scene().differences.length - state.found.size;
  if (name === 'complete') {
    state.playing = false;
    $('stars').textContent = '★★★';
    $('card-title').textContent = `${scene().name} complete!`;
    $('card-text').textContent = `All ${scene().differences.length} differences found. Score ${state.score}.`;
    $('overlay').classList.add('show');
    setMessage('Every difference found — scene complete!');
  } else {
    setMessage(`${state.found.size} found — ${left} still hiding. Click a difference on either picture!`);
  }
  updateHud();
  draw(performance.now());
  return true;
}

const shot = new URLSearchParams(location.search).get('shot');
if (!applyShotPreset(shot)) startScene(0, false);
requestAnimationFrame(loop);
