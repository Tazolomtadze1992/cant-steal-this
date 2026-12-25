// და-ყა-ვი logo that can be cut: geometry and motion only, no drawing. Units are the designer's own file (dayavi.svg).
export const TILE = 177.94, RADIUS = 16.86, TOP = 50.51;
export const LOGO = { x: 37.9, y: TOP, width: 559.58, height: TILE };
export const MAX_PIECES = 4;          // per tile
export const HOLD = 1000;             // ms the cut stays open after the last cut
const MIN_CHORD = 52, MIN_AREA = 2600, SLOWEST = 900;
const PUSH = 15, TURN = .075;
const OPEN = { w: 15, z: .7 }, CLOSE = { w: 12, z: 1 };

const still = () => ({ x: 0, y: 0, r: 0 });
const turn = (p, r) => ({ x: p.x * Math.cos(r) - p.y * Math.sin(r), y: p.x * Math.sin(r) + p.y * Math.cos(r) });
const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

export function area(poly) {
  return Math.abs(poly.reduce((sum, p, i) => { const q = poly[(i + 1) % poly.length]; return sum + p.x * q.y - q.x * p.y; }, 0)) / 2;
}
function centre(poly) {
  let x = 0, y = 0, sum = 0;
  poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], k = p.x * q.y - q.x * p.y; sum += k; x += (p.x + q.x) * k; y += (p.y + q.y) * k; });
  return { x: x / (3 * sum), y: y / (3 * sum) };
}
function piece(poly) { return { poly, c: centre(poly), pose: still(), vel: still(), target: still(), entry: null }; }
// 2 units of room, so the cutting mask never thins the tile's own rounded edge
function whole(x) { const a = x - 2, b = x + TILE + 2, t = TOP - 2, u = TOP + TILE + 2; return piece([{ x: a, y: t }, { x: b, y: t }, { x: b, y: u }, { x: a, y: u }]); }

export const createSlice = () => ({ tiles: [37.9, 228.07, 419.54].map(x => ({ x, pieces: [whole(x)] })), closeAt: null, closing: false });

const toLocal = (p, { c, pose }) => { const q = turn({ x: p.x - c.x - pose.x, y: p.y - c.y - pose.y }, -pose.r); return { x: q.x + c.x, y: q.y + c.y }; };

// Where a segment is inside a convex shape: [from, to] in 0..1, or null
export function inside(poly, a, b) {
  let from = 0, to = 1; const dx = b.x - a.x, dy = b.y - a.y;
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], nx = p.y - q.y, ny = q.x - p.x; // points inwards (clockwise on screen)
    const start = nx * (a.x - p.x) + ny * (a.y - p.y), along = nx * dx + ny * dy;
    if (Math.abs(along) < 1e-9) { if (start < 0) return null; continue; }
    const t = -start / along;
    if (along > 0) from = Math.max(from, t); else to = Math.min(to, t);
    if (from >= to) return null;
  }
  return [from, to];
}
export function split(poly, a, b) {
  const nx = a.y - b.y, ny = b.x - a.x, side = p => nx * (p.x - a.x) + ny * (p.y - a.y), left = [], right = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], s = side(p), e = side(q);
    if (s >= 0) left.push(p); if (s <= 0) right.push(p);
    if (s * e < 0) { const m = lerp(p, q, s / (s - e)); left.push(m); right.push(m); }
  });
  return [left, right];
}
// A half starts exactly where its parent is, moving as its parent moves, so a second cut mid-flight has no jump
function half(poly, parent) {
  const next = piece(poly), d = { x: next.c.x - parent.c.x, y: next.c.y - parent.c.y };
  for (const key of ['pose', 'target']) { const from = parent[key], moved = turn(d, from.r); next[key] = { x: from.x + moved.x - d.x, y: from.y + moved.y - d.y, r: from.r }; }
  const arm = turn(d, parent.pose.r);
  next.vel = { x: parent.vel.x - parent.vel.r * arm.y, y: parent.vel.y + parent.vel.r * arm.x, r: parent.vel.r };
  return next;
}
function cut(parent, a, b) {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  if (length < MIN_CHORD) return null;
  const halves = split(parent.poly, a, b);
  if (halves.some(poly => poly.length < 3 || area(poly) < MIN_AREA)) return null;
  const blade = turn({ x: (b.x - a.x) / length, y: (b.y - a.y) / length }, parent.pose.r), away = { x: -blade.y, y: blade.x };
  return halves.map((poly, i) => {
    const sign = i ? -1 : 1, next = half(poly, parent);
    next.target.x += away.x * PUSH * sign + blade.x * 4; next.target.y += away.y * PUSH * sign + blade.y * 4;
    next.target.r += TURN * sign;
    next.vel.x += away.x * 190 * sign + blade.x * 70; next.vel.y += away.y * 190 * sign + blade.y * 70; next.vel.r += .9 * sign;
    return next;
  });
}
// The blade moves from a to b. A piece is cut when the blade has gone in one side and out of another. Returns how many cuts.
export function stroke(slice, a, b, now) {
  let cuts = 0;
  for (const tile of slice.tiles) {
    let count = tile.pieces.length;
    tile.pieces = tile.pieces.flatMap(item => {
      const p = toLocal(a, item), q = toLocal(b, item), span = inside(item.poly, p, q);
      if (!span) { item.entry = null; return [item]; }
      if (span[0] > 0) item.entry = { ...lerp(p, q, span[0]), at: now };
      if (span[1] >= 1) return [item];
      const { entry } = item; item.entry = null;
      if (!entry || now - entry.at > SLOWEST || count >= MAX_PIECES) return [item];
      const halves = cut(item, entry, lerp(p, q, span[1]));
      if (!halves) return [item];
      cuts++; count++; return halves;
    });
  }
  if (cuts) { slice.closeAt = now + HOLD; slice.closing = false; }
  return cuts;
}
// Returns true while anything still has to be drawn again
export function step(slice, dt, now) {
  if (slice.closeAt !== null && now >= slice.closeAt) {
    slice.closeAt = null; slice.closing = true;
    for (const tile of slice.tiles) for (const item of tile.pieces) item.target = still();
  }
  const { w, z } = slice.closing ? CLOSE : OPEN;
  let moving = false;
  for (const tile of slice.tiles) {
    let rest = true;
    for (const item of tile.pieces) for (const key of ['x', 'y', 'r']) {
      for (let left = Math.min(dt, .05); left > 0; left -= 1 / 240) {
        const h = Math.min(left, 1 / 240);
        item.vel[key] += (w * w * (item.target[key] - item.pose[key]) - 2 * z * w * item.vel[key]) * h; item.pose[key] += item.vel[key] * h;
      }
      const fine = key === 'r' ? .0006 : .06;
      if (Math.abs(item.target[key] - item.pose[key]) > fine || Math.abs(item.vel[key]) > fine * 12) rest = false;
    }
    if (rest) { for (const item of tile.pieces) { item.pose = { ...item.target }; item.vel = still(); } if (slice.closing && tile.pieces.length > 1) tile.pieces = [whole(tile.x)]; }
    else moving = true;
  }
  if (!moving && slice.closing) slice.closing = false;
  return moving || slice.closeAt !== null;
}
