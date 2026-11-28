/**
 * Development aid: reports the geometry of every answer region, so a layout
 * change can be checked for overlaps without looking at every page by hand.
 * Loaded only when reader.html?book=<id>&probe=1 asks for it.
 */
import { answerArea, inkTable } from "./answers.js";

const PAGE_W = 595.32;
const PAGE_H = 841.92;

function inkCount(sum, x0, y0, x1, y1) {
  if (!sum) return -1;
  const w = Math.round(PAGE_W) + 1;
  const a = Math.max(0, Math.floor(x0));
  const b = Math.max(0, Math.floor(y0));
  const c = Math.min(w - 1, Math.ceil(x1));
  const d = Math.min(Math.round(PAGE_H), Math.ceil(y1));
  if (c <= a || d <= b) return 0;
  return sum[d * w + c] - sum[b * w + c] - sum[d * w + a] + sum[b * w + a];
}

const hits = (a, b) => a[0] < b[2] - 0.5 && a[2] > b[0] + 0.5 && a[1] < b[3] - 0.5 && a[3] > b[1] + 0.5;
const inside = (r, box) => r[0] >= box[0] - 1 && r[1] >= box[1] - 1 && r[2] <= box[2] + 1 && r[3] <= box[3] + 1;

export function probe(world, layout) {
  const report = [];
  for (const sheet of world.querySelectorAll(".sheet")) {
    const img = sheet.querySelector("img.bg");
    const sum = img ? inkTable(img, true) : null;
    const base = sheet.getBoundingClientRect();
    const k = base.width / PAGE_W;
    const toPage = (r) => [(r.left - base.left) / k, (r.top - base.top) / k, (r.right - base.left) / k, (r.bottom - base.top) / k];
    const boxes = [...sheet.querySelectorAll(".qa")].map((qa) => {
      const id = qa.dataset.q;
      const inner = qa.querySelector(".qa-in");
      const ctl = qa.querySelector(".ctl");
      const view = toPage(inner.getBoundingClientRect());
      // Only what the reader can see: a scrolled-away line is clipped, not printed over.
      const lines = [...qa.querySelectorAll(".ln")]
        .map((ln) => ({ i: Number(ln.dataset.i), r: toPage(ln.getBoundingClientRect()), pin: ln.classList.contains("pin-step") }))
        .filter((l) => inside(l.r, view));
      return {
        id,
        region: toPage(qa.getBoundingClientRect()),
        layoutRegion: layout.pages.flatMap((p) => p.questions).find((q) => q.id === id)?.region,
        inner: view,
        ctl: ctl ? toPage(ctl.getBoundingClientRect()) : null,
        ctlRows: ctl ? getComputedStyle(ctl).getPropertyValue("--rows").trim() : null,
        ctlButtons: ctl ? ctl.querySelectorAll("button").length : 0,
        scale: getComputedStyle(inner).getPropertyValue("--k").trim(),
        wrapper: qa.className,
        scroll: { h: inner.scrollHeight, c: inner.clientHeight, w: inner.scrollWidth, cw: inner.clientWidth },
        regionInk: sum ? inkCount(sum, ...toPage(qa.getBoundingClientRect())) : -1,
        lightInk: inkTable(img) ? inkCount(inkTable(img), ...toPage(qa.getBoundingClientRect())) : -1,
        area: (() => {
          const q = layout.pages.flatMap((p) => p.questions).find((x) => x.id === id);
          return q ? answerArea(q, qa) : null;
        })(),
        lines,
        aboxes: [...qa.querySelectorAll(".abox")].map((el) => toPage(el.getBoundingClientRect())),
      };
    });
    for (const b of boxes) {
      const bad = {};
      if (b.ctl) {
        const under = inkCount(sum, b.ctl[0] + 1, b.ctl[1] + 1, b.ctl[2] - 1, b.ctl[3] - 1);
        if (under > 8) bad.inkUnderCtl = under;
        const over = boxes.filter((o) => o.lines.some((l) => hits(b.ctl, l.r))).map((o) => o.id);
        if (over.length) bad.ctlOverText = over;
        const regions = boxes.filter((o) => o.id !== b.id && hits(b.ctl, o.region)).map((o) => o.id);
        if (regions.length) bad.ctlOverRegion = regions;
        if (b.ctl[0] < 0 || b.ctl[2] > PAGE_W || b.ctl[1] < 0 || b.ctl[3] > PAGE_H) bad.ctlOutsidePage = true;
      }
      const onInk = b.lines.filter((l) => !l.pin && inkCount(sum, l.r[0], l.r[1], l.r[2], l.r[3]) > 12).map((l) => l.i);
      if (onInk.length) bad.linesOnPrintedInk = onInk;
      if (Object.keys(bad).length) b.bad = bad;
    }
    report.push({ page: sheet.dataset.key, boxes });
  }
  const pre = document.createElement("pre");
  pre.id = "probe";
  pre.textContent = JSON.stringify(report);
  document.body.append(pre);
}
