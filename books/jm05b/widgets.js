/**
 * Interactive graphics for JM05 (B) Intro. to Geometry. The diamonds with a value
 * to vary are here: the triangle angle sums (Q7, Q8, Q13, Q16, Q17), right solids
 * (Q20) and cone cross-sections (Q32). The figure-chasing diamonds (Q27, Q34, Q36,
 * Q38–Q41) are Manim guides instead (tools/manim/jm05b_guides.py).
 *
 * Angle-sum picture: the triangle is built from its two base angles, so whatever
 * room is left is the true third angle; the third angle's expression is checked
 * against it. Beside it the three angles are laid side by side on a straight line,
 * where they fill exactly 180° only when the sum is right.
 */

import { C, S, T, H, scene, clear, sector, slider, readout, question, buttonRow, tabs, fmt } from "../../engine/widgets/kit.js";

const RAD = Math.PI / 180;
const TINTS = [[C.blueSoft, C.blue], [C.pinkSoft, C.pink], [C.amberSoft, C.amber]];

const deg = (v) => `${fmt(v, 1)}°`;
const tdeg = (v) => `${fmt(v, 1)}^\\circ`;

/** Unit vector from p to q. */
function unit(p, q) {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const n = Math.hypot(dx, dy) || 1;
  return [dx / n, dy / n];
}

/** The angle at v between p and q as a tinted wedge. */
function corner(svg, v, p, q, r, fill, stroke) {
  sector(svg, v[0], v[1], r, Math.atan2(p[1] - v[1], p[0] - v[0]), Math.atan2(q[1] - v[1], q[0] - v[0]), fill, stroke);
}

function tag(svg, x, y, text, color, anchor = "middle", size = 13) {
  T(svg, x, y, text, { "text-anchor": anchor, "font-size": size, "font-weight": 700, fill: color });
}

/**
 * Triangle from its base angles a (left) and b (right), fitted into box. `third`
 * is the value the question's expression gives the top angle. Returns the room
 * actually left at the top (180 − a − b), or null if the sides never meet.
 */
function triangle(svg, box, parts, { flip = false, names = [], ticks = false } = {}) {
  const [pa, pb, pc] = parts;
  const a = pa.v;
  const b = pb.v;
  const { x, y, w, h } = box;
  if (a <= 0 || b <= 0 || a + b >= 180) {
    const L = [x + w * 0.15, y + h * (flip ? 0.15 : 0.85)];
    const R = [x + w * 0.85, L[1]];
    const s = flip ? 1 : -1;
    S("line", { x1: L[0], y1: L[1], x2: R[0], y2: R[1], stroke: C.line, "stroke-width": 2 }, svg);
    for (const [P, ang, dir] of [[L, a, 1], [R, b, -1]]) {
      const t = Math.max(ang, 1) * RAD;
      S("line", { x1: P[0], y1: P[1], x2: P[0] + dir * Math.cos(t) * 110, y2: P[1] + s * Math.sin(t) * 110, stroke: C.red, "stroke-width": 2, "stroke-dasharray": "6 4" }, svg);
    }
    T(svg, x + w / 2, y + h / 2, "The two sides never meet: no triangle.", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.red });
    return null;
  }
  const la = Math.sin(b * RAD) / Math.sin((a + b) * RAD);
  const raw = [[0, 0], [1, 0], [la * Math.cos(a * RAD), la * Math.sin(a * RAD)]].map(([px, py]) => [px, flip ? py : -py]);
  const xs = raw.map((p) => p[0]);
  const ys = raw.map((p) => p[1]);
  const bw = Math.max(...xs) - Math.min(...xs);
  const bh = Math.max(...ys) - Math.min(...ys);
  // Room outside the triangle for the labels: names at the sides, angle values above and below.
  const k = Math.min((w - 44) / bw, (h - 84) / bh);
  const ox = x + (w - bw * k) / 2 - Math.min(...xs) * k;
  const oy = y + (flip ? 30 : 50) + (h - 84 - bh * k) / 2 - Math.min(...ys) * k;
  const [L, R, A] = raw.map(([px, py]) => [ox + px * k, oy + py * k]);
  S("polygon", { points: [L, R, A].map((p) => p.join(",")).join(" "), fill: "#fff", stroke: C.line, "stroke-width": 2.2, "stroke-linejoin": "round" }, svg);
  if (ticks) {
    for (const [p, q] of [[A, L], [A, R]]) {
      const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const u = unit(p, q);
      S("line", { x1: m[0] - u[1] * 7, y1: m[1] + u[0] * 7, x2: m[0] + u[1] * 7, y2: m[1] - u[0] * 7, stroke: C.line, "stroke-width": 2 }, svg);
    }
  }
  const left = 180 - a - b;
  const good = Math.abs(left - pc.v) < 1e-6;
  corner(svg, L, R, A, 26, TINTS[0][0], TINTS[0][1]);
  corner(svg, R, A, L, 26, TINTS[1][0], TINTS[1][1]);
  corner(svg, A, L, R, 24, TINTS[2][0], TINTS[2][1]);
  // Base angles beyond the base, read inwards from each corner; the third angle beyond its vertex.
  const out = flip ? -1 : 1;
  const by = L[1] + out * 22 + (flip ? 0 : 4);
  if (R[0] - L[0] < 190) {
    const midX = (L[0] + R[0]) / 2;
    tag(svg, midX - 8, by, pa.label, TINTS[0][1], "end");
    tag(svg, midX + 8, by, pb.label, TINTS[1][1], "start");
  } else {
    tag(svg, L[0] - 4, by, pa.label, TINTS[0][1], "start");
    tag(svg, R[0] + 4, by, pb.label, TINTS[1][1], "end");
  }
  const ay = A[1] - out * (flip ? 24 : 14);
  const ax = Math.max(x + 56, Math.min(x + w - 56, A[0]));
  tag(svg, ax, ay, pc.label, good ? C.green : C.red);
  if (!good) tag(svg, ax, ay - out * 16, `room left: ${deg(left)}`, C.red, "middle", 12);
  const nm = (s, px, py, anchor) => T(svg, px, py, s, { "text-anchor": anchor, "font-size": 15, "font-style": "italic", fill: C.ink });
  if (names[0]) nm(names[0], L[0] - 10, L[1] + 5, "end");
  if (names[1]) nm(names[1], R[0] + 10, R[1] + 5, "start");
  if (names[2]) nm(names[2], A[0] + 14, A[1] + 5, "start");
  return left;
}

/** The angles side by side at one point on a straight line: they fill the half-turn only if they add up to 180°. */
function onLine(svg, cx, cy, R, parts) {
  S("line", { x1: cx - R - 26, y1: cy, x2: cx + R + 26, y2: cy, stroke: C.line, "stroke-width": 2.2 }, svg);
  S("path", { d: `M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`, fill: "none", stroke: C.grey, "stroke-width": 1.4, "stroke-dasharray": "5 4" }, svg);
  let cum = 0;
  parts.forEach((p, i) => {
    if (p.v <= 0) return;
    const [fill, stroke] = TINTS[i % 3];
    const mid = sector(svg, cx, cy, R, Math.PI + cum * RAD, Math.PI + (cum + p.v) * RAD, fill, stroke);
    if (p.v >= 12) T(svg, cx + Math.cos(mid) * R * 0.64, cy + Math.sin(mid) * R * 0.64 + 4, deg(p.v), { "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: stroke });
    cum += p.v;
  });
  S("circle", { cx, cy, r: 3.5, fill: C.line }, svg);
  const ok = Math.abs(cum - 180) < 1e-6;
  const msg = ok ? "fills the straight angle exactly" : cum < 180 ? `${deg(180 - cum)} short of 180°` : `${deg(cum - 180)} past 180°`;
  // Left of centre: an angle sum past 180° spills below the line on the right.
  T(svg, cx - 46, cy + 24, `sum ${deg(cum)}`, { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: ok ? C.green : C.red });
  T(svg, cx - 46, cy + 41, msg, { "text-anchor": "middle", "font-size": 12, fill: ok ? C.green : C.red });
}

/** A question whose three angles depend on one unknown. */
function angleSum(root, cfg) {
  const svg = scene(640, 270);
  const s = slider(cfg.slider);
  const r = readout();
  root.append(question(cfg.q, cfg.lets), svg, s.el, r.el, buttonRow(cfg.buttons.map(([label, v]) => [label, () => s.set(v)])));
  const draw = (u) => {
    clear(svg);
    const parts = cfg.parts(u);
    triangle(svg, { x: 6, y: 6, w: 360, h: 258 }, parts, cfg.tri);
    onLine(svg, 500, 170, 100, parts);
    const [latex, ok, caption] = cfg.check(u, parts);
    r.set(latex, ok, caption);
  };
  s.on(draw);
  draw(s.get());
}

function q7(root) {
  angleSum(root, {
    q: "The angles of a triangle are $x$, $2x$ and $3x$. Find $x$.",
    lets: ["$x + 2x + 3x = 180^\\circ$ (∠ sum of △)"],
    slider: { label: "x", min: 10, max: 45, step: 1, value: 20, fmt: deg },
    buttons: [["Too small: 20°", 20], ["Answer: 30°", 30], ["Too big: 40°", 40]],
    tri: { names: [] },
    parts: (x) => [
      { v: x, label: `x = ${deg(x)}` },
      { v: 2 * x, label: `2x = ${deg(2 * x)}` },
      { v: 3 * x, label: `3x = ${deg(3 * x)}` },
    ],
    check: (x) => [
      `x + 2x + 3x = 6x = 6(${fmt(x)}^\\circ) = ${tdeg(6 * x)}`,
      6 * x === 180,
      6 * x === 180 ? "6x = 180°, so x = 30°: the angles are 30°, 60° and 90°." : `6x must be 180°. Here it is ${deg(6 * x)}, so the top angle does not fit.`,
    ],
  });
}

function isosceles(root, q) {
  angleSum(root, {
    q,
    lets: ["$\\angle Q = \\angle R = x$", "$58^\\circ + x + x = 180^\\circ$ (∠ sum of △)"],
    slider: { label: "x = ∠Q = ∠R", min: 40, max: 80, step: 1, value: 50, fmt: deg },
    buttons: [["Too small: 50°", 50], ["Answer: 61°", 61], ["Too big: 70°", 70]],
    tri: { names: ["Q", "R", "P"], ticks: true },
    parts: (x) => [
      { v: x, label: `x = ${deg(x)}` },
      { v: x, label: `x = ${deg(x)}` },
      { v: 58, label: "58°" },
    ],
    check: (x) => [
      `58^\\circ + 2x = 58^\\circ + ${tdeg(2 * x)} = ${tdeg(58 + 2 * x)}`,
      58 + 2 * x === 180,
      58 + 2 * x === 180 ? "2x = 122°, so x = 61°. The two equal base angles share what 58° leaves." : "The two base angles must share 180° − 58° = 122° equally.",
    ],
  });
}

function q8(root) {
  isosceles(root, "In $\\triangle PQR$, $PQ = PR$ and $\\angle P = 58^\\circ$. Find $x$.");
}

function q16(root) {
  isosceles(root, "In $\\triangle PQR$, $\\angle Q = \\angle R$. If $\\angle P = 58^\\circ$, find $\\angle Q$.");
}

function q13(root) {
  angleSum(root, {
    q: "In $\\triangle ABC$, $\\angle B = 10x$, $\\angle A = 60^\\circ - x$ and $\\angle C = x + 70^\\circ$. Find $x$.",
    lets: ["$10x + (60^\\circ - x) + (x + 70^\\circ) = 180^\\circ$ (∠ sum of △)"],
    slider: { label: "x", min: 1, max: 10, step: 0.5, value: 3, fmt: deg },
    buttons: [["Too small: 3°", 3], ["Answer: 5°", 5], ["Too big: 8°", 8]],
    tri: { names: ["B", "A", "C"], flip: true },
    parts: (x) => [
      { v: 10 * x, label: `10x = ${deg(10 * x)}` },
      { v: 60 - x, label: `60° − x = ${deg(60 - x)}` },
      { v: x + 70, label: `x + 70° = ${deg(x + 70)}` },
    ],
    check: (x) => [
      `10x + (60^\\circ - x) + (x + 70^\\circ) = 10x + 130^\\circ = ${tdeg(10 * x + 130)}`,
      10 * x + 130 === 180,
      10 * x + 130 === 180 ? "The −x and +x cancel: 10x = 50°, so x = 5°." : "Watch ∠A and ∠C: one loses x, the other gains x, so only 10x changes the sum.",
    ],
  });
}

function q17(root) {
  const sets = [["(a)", 10, 100, 70], ["(b)", 55, 50, 65], ["(c)", 83, 35, 62], ["(d)", 104, 47, 39]];
  const svg = scene(640, 270);
  const ss = [1, 2, 3].map((i) => slider({ label: `Angle ${i}`, min: 1, max: 170, step: 1, value: sets[0][i], fmt: deg, play: false }));
  const r = readout();
  let busy = false;
  const preset = (i) => {
    busy = true;
    ss.forEach((s, j) => s.set(sets[i][j + 1]));
    busy = false;
    draw();
  };
  root.append(
    question("Can each set of angles be the three interior angles of a triangle?", ["Angles of a triangle add up to $180^\\circ$ (∠ sum of △)."]),
    tabs(sets.map((s) => `${s[0]} ${s[1]}°, ${s[2]}°, ${s[3]}°`), preset),
    svg,
    ...ss.map((s) => s.el),
    r.el,
  );
  function draw() {
    if (busy) return;
    clear(svg);
    const v = ss.map((s) => s.get());
    const parts = v.map((a) => ({ v: a, label: deg(a) }));
    triangle(svg, { x: 6, y: 6, w: 360, h: 258 }, parts);
    onLine(svg, 500, 170, 100, parts);
    const sum = v[0] + v[1] + v[2];
    r.set(`${v.map(tdeg).join(" + ")} = ${tdeg(sum)}${sum === 180 ? "" : " \\ne 180^\\circ"}`, sum === 180,
      sum === 180 ? "They add up to 180°: these can be the angles of a triangle." : "They do not add up to 180°: the third angle does not fit the room left.",
      { yes: "can be a triangle", no: "cannot" });
  }
  ss.forEach((s) => s.on(draw));
  draw();
}

/* ---------------------------------------------------------------- Q20 right solids */

const SOLIDS = [
  { tab: "(a)", name: "Cuboid", kind: "prism", n: 4, t0: -0.4, lean: 0 },
  { tab: "(b)", name: "Triangular prism", kind: "prism", n: 3, t0: 0.55, lean: 0 },
  { tab: "(c)", name: "Cylinder", kind: "cyl", lean: 26 },
  { tab: "(d)", name: "Square pyramid", kind: "pyr", n: 4, t0: -0.4, lean: 0 },
  { tab: "(e)", name: "Cone", kind: "cone", lean: 30 },
  { tab: "(f)", name: "Frustum", kind: "frustum", lean: 0 },
];

function edge(svg, p, q, hidden, color = C.line) {
  S("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: color, "stroke-width": hidden ? 1.4 : 2.2, "stroke-dasharray": hidden ? "6 4" : null }, svg);
}

function ellipse(svg, cx, cy, rx, ry, { back = true, fill = "none" } = {}) {
  if (fill !== "none") S("ellipse", { cx, cy, rx, ry, fill, stroke: "none", opacity: 0.6 }, svg);
  S("path", { d: `M${cx - rx},${cy} A${rx},${ry} 0 0 0 ${cx + rx},${cy}`, fill: "none", stroke: C.line, "stroke-width": 2.2 }, svg);
  S("path", { d: `M${cx - rx},${cy} A${rx},${ry} 0 0 1 ${cx + rx},${cy}`, fill: "none", stroke: C.line, "stroke-width": back ? 2.2 : 1.4, "stroke-dasharray": back ? null : "6 4" }, svg);
}

function drawSolid(svg, solid, lean) {
  const cx = 250;
  const cy = 236;
  const rx = 104;
  const ry = 30;
  const h = 160;
  const dx = h * Math.tan(lean * RAD);
  const top = [cx + dx, cy - h];
  T(svg, 16, 24, solid.name, { "font-size": 15, "font-weight": 700, fill: C.ink });
  if (solid.kind === "prism" || solid.kind === "pyr") {
    const base = Array.from({ length: solid.n }, (_, k) => {
      const t = solid.t0 + (k * 2 * Math.PI) / solid.n;
      return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), Math.sin(t)];
    });
    const back = base.reduce((m, p, i) => (p[2] < base[m][2] ? i : m), 0);
    const n = solid.n;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      edge(svg, base[i], base[j], i === back || j === back);
    }
    if (solid.kind === "prism") {
      const tp = base.map(([x, y]) => [x + dx, y - h]);
      S("polygon", { points: tp.map((p) => p.join(",")).join(" "), fill: C.blueSoft, stroke: "none", opacity: 0.7 }, svg);
      for (let i = 0; i < n; i++) {
        edge(svg, tp[i], tp[(i + 1) % n], false);
        edge(svg, base[i], tp[i], i === back);
      }
    } else {
      base.forEach((p, i) => edge(svg, p, top, i === back));
    }
  } else {
    const fr = solid.kind === "frustum";
    ellipse(svg, cx, cy, rx, ry, { back: false });
    if (solid.kind === "cyl" || fr) {
      const k = fr ? 0.58 : 1;
      ellipse(svg, top[0], top[1], rx * k, ry * k, { fill: C.blueSoft });
      edge(svg, [cx - rx, cy], [top[0] - rx * k, top[1]], false);
      edge(svg, [cx + rx, cy], [top[0] + rx * k, top[1]], false);
    } else {
      edge(svg, [cx - rx, cy], top, false);
      edge(svg, [cx + rx, cy], top, false);
    }
  }
  // Axis: base centre to top centre (or apex), and the vertical through the top.
  S("line", { x1: cx, y1: cy, x2: top[0], y2: top[1], stroke: C.blue, "stroke-width": 2.4, "stroke-dasharray": "8 4" }, svg);
  S("circle", { cx, cy, r: 3.5, fill: C.blue }, svg);
  S("circle", { cx: top[0], cy: top[1], r: 3.5, fill: C.blue }, svg);
  const between = 90 - Math.abs(lean);
  if (lean === 0) {
    S("path", { d: `M${cx + 14},${cy} L${cx + 14},${cy - 14} L${cx},${cy - 14}`, fill: "none", stroke: C.green, "stroke-width": 2 }, svg);
  } else {
    S("line", { x1: top[0], y1: top[1], x2: top[0], y2: cy, stroke: C.grey, "stroke-width": 1.4, "stroke-dasharray": "3 4" }, svg);
    const side = lean > 0 ? 0 : Math.PI;
    sector(svg, cx, cy, 30, side, Math.atan2(top[1] - cy, top[0] - cx), C.redSoft, C.red);
  }
  const fr = solid.kind === "frustum";
  const col = fr ? C.grey : lean === 0 ? C.green : C.red;
  T(svg, 464, 70, "axis (blue) and base:", { "font-size": 13, fill: C.ink });
  T(svg, 464, 92, `${deg(between)}`, { "font-size": 22, "font-weight": 700, fill: col });
  T(svg, 464, 116, lean === 0 ? "perpendicular" : "slanted", { "font-size": 13, fill: col });
  if (fr) {
    T(svg, 464, 136, "but the two ends", { "font-size": 13, fill: C.red });
    T(svg, 464, 153, "differ in size", { "font-size": 13, fill: C.red });
  }
}

function q20(root) {
  let cur = SOLIDS[0];
  const svg = scene(640, 280);
  const s = slider({ label: "Lean of the axis", min: -40, max: 40, step: 2, value: 0, fmt: deg, play: false });
  const r = readout();
  root.append(
    question("Determine whether each of the following solids is a right solid.", [
      "A right prism or cylinder: the side edges are perpendicular to the base.",
      "A right pyramid or cone: the vertex is directly above the centre of the base.",
    ]),
    tabs(SOLIDS.map((x) => `${x.tab} ${x.name}`), (i) => {
      cur = SOLIDS[i];
      s.set(cur.lean);
    }),
    svg,
    s.el,
    r.el,
  );
  const draw = (lean) => {
    clear(svg);
    drawSolid(svg, cur, lean);
    const fr = cur.kind === "frustum";
    const ok = lean === 0 && !fr;
    const caption = fr
      ? "Its top and bottom are circles of different sizes, so it is not a prism, cylinder, pyramid or cone. The answer counts it as not a right solid."
      : ok
        ? "The axis is perpendicular to the base: a right solid."
        : `The axis leans ${deg(Math.abs(lean))} from upright: an oblique solid, not a right solid.`;
    r.set(`\\text{angle between axis and base} = ${tdeg(90 - Math.abs(lean))}`, ok, caption, { yes: "right solid", no: "not a right solid" });
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q32 cone cross-sections */

function q32(root) {
  const body = H("div");
  root.append(
    question("A right circular cone stands on horizontal ground. Sketch the cross-section if it is cut (a) horizontally along AB, (b) vertically from the vertex to the ground.", [
      "Slide the cut and watch the true shape on the right.",
    ]),
    tabs(["(a) Horizontal cut", "(b) Vertical cut"], (i) => mount(i)),
    body,
  );
  const cx = 180;
  const by = 246;
  const R = 112;
  const Ht = 200;
  const q = 0.28;
  const px = 470;

  function cone(svg) {
    S("polygon", { points: `${cx - R - 50},${by + 8} ${cx + R + 70},${by + 8} ${cx + R + 30},${by - 22} ${cx - R - 90},${by - 22}`, fill: C.soft, stroke: C.grey, "stroke-width": 1 }, svg);
    S("path", { d: `M${cx - R},${by} L${cx},${by - Ht} L${cx + R},${by} A${R},${R * q} 0 0 1 ${cx - R},${by} Z`, fill: "#f4f6fa", stroke: "none" }, svg);
    ellipse(svg, cx, by, R, R * q, { back: false });
    edge(svg, [cx - R, by], [cx, by - Ht], false);
    edge(svg, [cx + R, by], [cx, by - Ht], false);
    T(svg, cx, by - Ht - 8, "vertex", { "text-anchor": "middle", "font-size": 12, fill: C.ink });
    S("line", { x1: px - 130, y1: 20, x2: px - 130, y2: 260, stroke: C.soft, "stroke-width": 2 }, svg);
    T(svg, px, 24, "true shape of the cut", { "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: C.ink });
  }

  function mount(mode) {
    body.replaceChildren();
    const svg = scene(640, 280);
    const s = mode === 0
      ? slider({ label: "Height of the cut", min: 0, max: 90, step: 5, value: 65, fmt: (v) => `${v}%`, play: true })
      : slider({ label: "Distance from the vertex line", min: 0, max: 80, step: 5, value: 0, fmt: (v) => `${v}%`, play: true });
    const r = readout();
    body.append(svg, s.el, r.el, buttonRow(mode === 0
      ? [["Line AB", () => s.set(65)], ["At the ground", () => s.set(0)]]
      : [["Through the vertex", () => s.set(0)], ["Off the vertex", () => s.set(40)]]));
    const draw = (v) => {
      clear(svg);
      cone(svg);
      if (mode === 0) {
        const z = (v / 100) * Ht;
        const rr = R * (1 - v / 100);
        const y = by - z;
        S("ellipse", { cx, cy: y, rx: rr, ry: rr * q, fill: C.redSoft, stroke: "none", opacity: 0.85 }, svg);
        S("path", { d: `M${cx - rr},${y} A${rr},${rr * q} 0 0 0 ${cx + rr},${y}`, fill: "none", stroke: C.red, "stroke-width": 2.6 }, svg);
        S("path", { d: `M${cx - rr},${y} A${rr},${rr * q} 0 0 1 ${cx + rr},${y}`, fill: "none", stroke: C.red, "stroke-width": 1.6, "stroke-dasharray": "5 4" }, svg);
        if (v > 0) {
          T(svg, cx - rr - 10, y + 4, "A", { "text-anchor": "end", "font-size": 13, "font-style": "italic", fill: C.ink });
          T(svg, cx + rr + 10, y + 4, "B", { "font-size": 13, "font-style": "italic", fill: C.ink });
        }
        S("circle", { cx: px, cy: 150, r: R * 0.9, fill: "none", stroke: C.grey, "stroke-width": 1.2, "stroke-dasharray": "4 4" }, svg);
        S("circle", { cx: px, cy: 150, r: Math.max(rr * 0.9, 1), fill: C.redSoft, stroke: C.red, "stroke-width": 2.4 }, svg);
        T(svg, px, 268, "grey: the base circle", { "text-anchor": "middle", "font-size": 11, fill: C.grey });
        r.set(`\\text{cross-section: circle, radius} = ${fmt(100 - v)}\\% \\text{ of the base}`, true,
          v === 0 ? "At the ground the cut is the base itself." : "Every horizontal cut is a circle. It shrinks towards the vertex, so it is not a uniform cross-section.",
          { yes: "circle" });
      } else {
        const d = (v / 100) * R;
        const zmax = Ht * (1 - d / R);
        const pts = [];
        const flat = [];
        const N = 40;
        for (let i = 0; i <= N; i++) {
          const z = (zmax * i) / N;
          const rz = R * (1 - z / Ht);
          const w = Math.sqrt(Math.max(rz * rz - d * d, 0));
          pts.push([cx + w, by - z + d * q]);
          flat.push([px + w * 0.9, 250 - z * 0.9]);
        }
        const mirror = (arr, c) => arr.slice().reverse().map(([x, y]) => [2 * c - x, y]);
        const shape = pts.concat(mirror(pts, cx));
        const true_ = flat.concat(mirror(flat, px));
        S("polygon", { points: shape.map((p) => p.join(",")).join(" "), fill: C.redSoft, stroke: C.red, "stroke-width": 2.4, opacity: 0.9 }, svg);
        S("polygon", { points: true_.map((p) => p.join(",")).join(" "), fill: C.redSoft, stroke: C.red, "stroke-width": 2.4 }, svg);
        const ok = v === 0;
        if (ok) {
          for (const side of [-1, 1]) {
            const m = [px + side * R * 0.45, 250 - Ht * 0.45];
            const u = unit([px + side * R * 0.9, 250], [px, 250 - Ht * 0.9]);
            S("line", { x1: m[0] - u[1] * 7, y1: m[1] + u[0] * 7, x2: m[0] + u[1] * 7, y2: m[1] - u[0] * 7, stroke: C.red, "stroke-width": 2 }, svg);
          }
        }
        r.set(ok ? "\\text{two sides} = \\text{slant height, so they are equal}" : "\\text{the sides curve: the cut misses the vertex}", ok,
          ok ? "Cut from the vertex straight down: an isosceles triangle (both sides are slant heights)." : "Move the cut back to the vertex to get the answer's isosceles triangle.",
          { yes: "isosceles triangle", no: "not a triangle" });
      }
    };
    s.on(draw);
    draw(s.get());
  }
  mount(0);
}

const REGISTRY = { q7, q8, q13, q16, q17, q20, q32 };

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root) {
  REGISTRY[id]?.(root);
}
