/**
 * Worked solutions for JM05 (B) Intro. to Geometry, following the teacher's ANS.
 * Field reference: docs/02-book-format.md. House style: docs/03-authoring-style.md.
 */

import { m, t, h, table, pin } from "../../engine/authoring.js";

const VFE = (xs, v, f, e) => table({ pin: true, at: { xs, ys: [296, 316, 336, 356] }, rows: [[`$V$: ${v}`], [`$F$: ${f}`], [`$E$: ${e}`]] });

export const SOLUTIONS = [
  {
    // ANS prints "c = 90°" here; the unknown in the figure is a.
    id: "q1",
    boxes: [{
      steps: [
        m("a + 40^\\circ + 50^\\circ = 180^\\circ", "∠ sum of △"),
        m("a = 90^\\circ"),
      ],
    }],
  },

  {
    id: "q2",
    boxes: [{
      steps: [
        m("b + 30^\\circ + 90^\\circ = 180^\\circ", "∠ sum of △"),
        m("b = 60^\\circ"),
      ],
    }],
  },

  {
    // ANS prints "b = 60°" here; the unknown in the figure is c.
    id: "q3",
    boxes: [{
      steps: [
        m("c + 60^\\circ + 60^\\circ = 180^\\circ", "∠ sum of △"),
        m("c = 60^\\circ"),
      ],
    }],
  },

  {
    id: "q4",
    boxes: [{
      steps: [
        m("d + 20^\\circ + 20^\\circ = 180^\\circ", "∠ sum of △"),
        m("d = 140^\\circ"),
      ],
    }],
  },

  {
    id: "q5",
    boxes: [{
      steps: [
        m("e + 70^\\circ + 90^\\circ = 180^\\circ", "∠ sum of △"),
        m("e = 20^\\circ"),
      ],
    }],
  },

  {
    id: "q6",
    boxes: [{
      steps: [
        m("f + 20^\\circ + 130^\\circ = 180^\\circ", "∠ sum of △"),
        m("f = 30^\\circ"),
      ],
    }],
  },

  {
    id: "q7",
    boxes: [{
      steps: [
        m("x + 2x + 3x = 180^\\circ", "∠ sum of △"),
        m("6x = 180^\\circ"),
        m("x = \\underline{\\underline{30^\\circ}}"),
      ],
    }],
  },

  {
    id: "q8",
    boxes: [{
      steps: [
        t("In $\\triangle PQR$,"),
        m("\\because 58^\\circ + x + x = 180^\\circ"),
        m("\\therefore 2x = 180^\\circ - 58^\\circ"),
        m("x = \\dfrac{180^\\circ - 58^\\circ}{2}"),
        m("= \\underline{\\underline{61^\\circ}}"),
      ],
    }],
  },

  {
    id: "q9",
    boxes: [{
      steps: [
        t("In $\\triangle DEF$,"),
        m("\\because 62^\\circ + 30^\\circ + (y + 10^\\circ) = 180^\\circ"),
        m("\\therefore y = 180^\\circ - 62^\\circ - 30^\\circ - 10^\\circ"),
        m("= \\underline{\\underline{78^\\circ}}"),
      ],
    }],
  },

  {
    id: "q10",
    boxes: [{
      steps: [
        m("y + y + 30^\\circ + y - 6^\\circ = 180^\\circ", "∠ sum of △"),
        m("3y = 156^\\circ"),
        m("y = 52^\\circ"),
      ],
    }],
  },

  {
    id: "q11",
    boxes: [{
      steps: [
        m("x + 108^\\circ + (x - 20^\\circ) = 180^\\circ", "∠ sum of △"),
        m("2x + 88^\\circ = 180^\\circ"),
        m("2x = 92^\\circ"),
        m("x = \\underline{\\underline{46^\\circ}}"),
      ],
    }],
  },

  {
    id: "q12",
    boxes: [{
      steps: [
        m("3x + 37^\\circ + x + x + 28^\\circ = 180^\\circ", "∠ sum of △"),
        m("5x = 115^\\circ"),
        m("x = 23^\\circ"),
      ],
    }],
  },

  {
    id: "q13",
    boxes: [{
      steps: [
        t("In $\\triangle ABC$,"),
        m("\\because 10x + (60^\\circ - x) + (x + 70^\\circ) = 180^\\circ"),
        m("\\therefore 10x + 60^\\circ + 70^\\circ = 180^\\circ"),
        m("10x = 180^\\circ - 60^\\circ - 70^\\circ"),
        m("10x = 50^\\circ"),
        m("x = \\dfrac{50^\\circ}{10}"),
        m("= \\underline{\\underline{5^\\circ}}"),
      ],
    }],
  },

  {
    id: "q14",
    boxes: [{
      steps: [
        t("In $\\triangle ABC$,"),
        m("\\angle A + \\angle B + \\angle C = 180^\\circ", "∠ sum of △"),
        m("80^\\circ + (x + 22^\\circ) + (2x - 12^\\circ) = 180^\\circ"),
        m("3x + 90^\\circ = 180^\\circ"),
        m("x = 30^\\circ"),
      ],
    }],
  },

  {
    id: "q15",
    boxes: [{
      steps: [
        t("In $\\triangle ABC$,"),
        m("\\angle A + \\angle B + \\angle C = 180^\\circ", "∠ sum of △"),
        m("36^\\circ + 105^\\circ + \\angle C = 180^\\circ"),
        m("141^\\circ + \\angle C = 180^\\circ"),
        m("\\angle C = \\underline{\\underline{39^\\circ}}"),
      ],
    }],
  },

  {
    id: "q16",
    boxes: [{
      steps: [
        t("In $\\triangle PQR$,"),
        m("\\angle P + \\angle Q + \\angle R = 180^\\circ", "∠ sum of △"),
        m("58^\\circ + 2\\angle Q = 180^\\circ"),
        m("\\angle Q = \\dfrac{180^\\circ - 58^\\circ}{2}"),
        m("= \\underline{\\underline{61^\\circ}}"),
      ],
    }],
  },

  {
    id: "q17",
    boxes: [
      {
        steps: [
          h("(a)"),
          m("\\because 10^\\circ + 100^\\circ + 70^\\circ = 180^\\circ"),
          t("$\\therefore$ $10^\\circ$, $100^\\circ$ and $70^\\circ$ can be the three interior angles of a triangle."),
        ],
      },
      {
        steps: [
          h("(b)"),
          m("\\because 55^\\circ + 50^\\circ + 65^\\circ = 170^\\circ \\ne 180^\\circ"),
          t("$\\therefore$ $55^\\circ$, $50^\\circ$ and $65^\\circ$ cannot be the three interior angles of a triangle."),
        ],
      },
      {
        steps: [
          h("(c)"),
          m("\\because 83^\\circ + 35^\\circ + 62^\\circ = 180^\\circ"),
          t("$\\therefore$ $83^\\circ$, $35^\\circ$ and $62^\\circ$ can be the three interior angles of a triangle."),
        ],
      },
      {
        steps: [
          h("(d)"),
          m("\\because 104^\\circ + 47^\\circ + 39^\\circ = 190^\\circ \\ne 180^\\circ"),
          t("$\\therefore$ $104^\\circ$, $47^\\circ$ and $39^\\circ$ cannot be the three interior angles of a triangle."),
        ],
      },
    ],
  },

  {
    id: "q18",
    boxes: [{
      bare: true,
      steps: [
        pin(357, 494, 500, 514, "$\\underline{B\\text{ and }C\\text{ are polyhedra.}}$"),
      ],
    }],
  },

  {
    id: "q19",
    boxes: [{
      bare: true,
      steps: [
        pin(322, 566, 546, 582, "(a) Rectangular prism (or cuboid)", { left: true }),
        pin(322, 588, 546, 604, "(b) Triangular pyramid (or tetrahedron)", { left: true }),
        pin(322, 610, 546, 626, "(c) Pentagonal pyramid", { left: true }),
      ],
    }],
  },

  {
    id: "q20",
    boxes: [{
      bare: true,
      steps: [
        pin(66, 745, 126, 763, "Yes."),
        pin(138, 745, 198, 763, "Yes."),
        pin(210, 745, 270, 763, "No."),
        pin(282, 745, 342, 763, "Yes."),
        pin(354, 745, 414, 763, "No."),
        pin(426, 745, 486, 763, "No."),
      ],
    }],
  },

  {
    id: "q21",
    boxes: [{
      bare: true,
      steps: [
        pin(330, 374, 400, 390, "(a) Yes", { left: true }),
        pin(330, 394, 400, 410, "(b) No", { left: true }),
        pin(330, 414, 400, 430, "(c) No", { left: true }),
      ],
    }],
  },

  {
    id: "q22",
    // The page prints "(a)" and "(b)" itself, above its two prisms, and the
    // blank for the answer is one band under both. Each part is its own box, so
    // the step button reveals them one at a time, side by side on that line.
    boxes: [
      { steps: [t("(a) a rectangle.")] },
      { steps: [t("(b) a pentagon (house shape).")] },
    ],
  },

  {
    // The page prints this part's label in a column of its own. The reader
    // reads the working (a)(i), (a)(ii) then (b) left to right, so the two
    // columns are swapped from the printed labels' order.
    id: "q23",
    swapParts: true,
    boxes: [
      {
        steps: [
          h("(a)(i)"),
          t("The cross section is: a circle."),
        ],
      },
      {
        steps: [
          h("(a)(ii)"),
          t("The cross section is: a rectangle."),
        ],
      },
      {
        // The page prints this part's label at the left margin, in a column of
        // its own, so the sentence is split where it reads naturally instead of
        // being squeezed onto one unbreakable line.
        steps: [
          h("(b)"),
          t("$\\underline{\\text{The cross section obtained in (a)(i)}}$"),
          t("$\\underline{\\text{is a uniform cross section.}}$"),
        ],
      },
    ],
  },

  {
    // ANS draws the (b) cross-section (the front face) without words; described here.
    id: "q24",
    boxes: [{
      bare: true,
      steps: [
        pin(300, 86, 490, 102, "(a) Yes", { left: true }),
        pin(300, 106, 490, 122, "(b) Yes", { left: true }),
        // The three lines under (b) read as one answer, so one tap reveals them.
        { ...pin(300, 126, 490, 142, "Uniform cross-section:", { left: true }), with: true },
        { ...pin(300, 142, 490, 158, "a rectangle on a trapezium.", { left: true }), with: true },
      ],
    }],
  },

  {
    id: "q25",
    boxes: [{
      bare: true,
      steps: [
        VFE([58, 138], 8, 6, 12),
        VFE([154, 234], 12, 8, 18),
        VFE([250, 330], 12, 8, 18),
        VFE([346, 426], 6, 8, 12),
        VFE([442, 522], 5, 5, 8),
        pin(180, 362, 420, 378, "$V + F - E = 2$"),
      ],
    }],
  },

  {
    id: "q26",
    boxes: [
      {
        w: 165,
        steps: [
          t("In $\\triangle PQR$,"),
          m("\\angle QRP + \\angle RPQ + \\angle PQR = 180^\\circ", "∠ sum of △"),
          m("\\angle QRP + 50^\\circ + 90^\\circ = 180^\\circ"),
          m("\\angle QRP = 40^\\circ"),
          m("\\angle PRS = 73^\\circ - 40^\\circ"),
          m("= 33^\\circ"),
        ],
      },
      {
        w: 165,
        steps: [
          t("In $\\triangle PRS$,"),
          m("\\angle SPR + \\angle PRS + \\angle PSR = 180^\\circ", "∠ sum of △"),
          m("\\angle SPR + 33^\\circ + 80^\\circ = 180^\\circ"),
          m("\\angle SPR = \\underline{\\underline{67^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q27",
    boxes: [
      {
        w: 165,
        steps: [
          t("In $\\triangle ABD$,"),
          m("\\angle ABD + \\angle BDA + \\angle BAD = 180^\\circ", "∠ sum of △"),
          m("103^\\circ + x + (x + 17^\\circ) = 180^\\circ"),
          m("2x + 120^\\circ = 180^\\circ"),
          m("2x = 60^\\circ"),
          m("x = \\underline{\\underline{30^\\circ}}"),
        ],
      },
      {
        w: 165,
        steps: [
          t("In $\\triangle ACD$,"),
          m("\\angle CAD + \\angle ACD + \\angle CDA = 180^\\circ", "∠ sum of △"),
          m("17^\\circ + y + 30^\\circ = 180^\\circ"),
          m("y + 47^\\circ = 180^\\circ"),
          m("y = \\underline{\\underline{133^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q28",
    boxes: [
      {
        w: 160,
        steps: [
          t("In $\\triangle PRS$,"),
          m("\\angle RPS + \\angle PRS + \\angle PSR = 180^\\circ", "∠ sum of △"),
          m("40^\\circ + 82^\\circ + x = 180^\\circ"),
          m("x = 180^\\circ - 40^\\circ - 82^\\circ"),
          m("= \\underline{\\underline{58^\\circ}}"),
        ],
      },
      {
        w: 160,
        steps: [
          t("In $\\triangle PQS$,"),
          m("\\angle QPS + \\angle PQS + \\angle PSQ = 180^\\circ", "∠ sum of △"),
          m("(39^\\circ + 40^\\circ) + y + x = 180^\\circ"),
          m("(39^\\circ + 40^\\circ) + y + 58^\\circ = 180^\\circ"),
          m("y = 180^\\circ - 39^\\circ - 40^\\circ - 58^\\circ"),
          m("= \\underline{\\underline{43^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q29",
    boxes: [
      {
        w: 230,
        steps: [
          h("(a)"),
          t("In $\\triangle PQR$,"),
          m("\\angle PQR + \\angle QRP + \\angle RPQ = 180^\\circ", "∠ sum of △"),
          m("34^\\circ + 39^\\circ + (60^\\circ + x) = 180^\\circ"),
          m("x = 180^\\circ - 34^\\circ - 39^\\circ - 60^\\circ"),
          m("= \\underline{\\underline{47^\\circ}}"),
          t("In $\\triangle PQS$,"),
          m("\\angle PQS + \\angle QSP + \\angle SPQ = 180^\\circ", "∠ sum of △"),
          m("[34^\\circ + (y + 11^\\circ)] + y + 47^\\circ = 180^\\circ"),
          m("92^\\circ + 2y = 180^\\circ"),
          m("2y = 88^\\circ"),
          m("y = \\underline{\\underline{44^\\circ}}"),
        ],
      },
      {
        w: 230,
        steps: [
          h("(b)"),
          m("\\angle PQS = 34^\\circ + (y + 11^\\circ)"),
          m("= 34^\\circ + (44^\\circ + 11^\\circ)"),
          m("= 89^\\circ"),
          m("\\ne 90^\\circ"),
          t("$\\therefore$ $\\triangle PQS$ is not a right-angled triangle."),
          t("$\\therefore$ Peter's claim is disagreed."),
        ],
      },
    ],
  },

  {
    id: "q30",
    boxes: [
      {
        w: 175,
        steps: [
          m("\\because \\angle CDE = \\angle ABC = 120^\\circ"),
          m("\\therefore 90^\\circ + x = 120^\\circ"),
          m("x = \\underline{\\underline{30^\\circ}}"),
        ],
      },
      {
        w: 175,
        steps: [
          t("In $\\triangle CDF$,"),
          m("\\angle CDF + \\angle CFD + \\angle FCD = 180^\\circ", "∠ sum of △"),
          m("90^\\circ + x + y = 180^\\circ"),
          m("90^\\circ + 30^\\circ + y = 180^\\circ"),
          m("y = 180^\\circ - 90^\\circ - 30^\\circ"),
          m("= \\underline{\\underline{60^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q31",
    boxes: [
      {
        steps: [
          t("In $\\triangle PQR$,"),
          m("\\angle P + \\angle Q + \\angle R = 180^\\circ", "∠ sum of △"),
          m("3\\angle Q + \\angle Q + 64^\\circ = 180^\\circ"),
          m("4\\angle Q + 64^\\circ = 180^\\circ"),
          m("4\\angle Q = 116^\\circ"),
          m("\\angle Q = 29^\\circ"),
        ],
      },
      {
        steps: [
          t("Obviously, $\\angle Q$ cannot be the largest interior angle of $\\triangle PQR$."),
          m("\\angle P = 3\\angle Q"),
          m("= 3(29^\\circ)"),
          m("= 87^\\circ"),
          m("> \\angle R"),
          t("$\\therefore$ The largest interior angle of $\\triangle PQR$ is $87^\\circ$."),
        ],
      },
    ],
  },

  {
    id: "q32",
    boxes: [
      {
        left: 89,
        steps: [
          h("(a)"),
          t("a circle"),
        ],
      },
      {
        left: 238,
        steps: [
          h("(b)"),
          t("an isosceles triangle"),
        ],
      },
    ],
  },

  {
    // ANS sketches the 2-D representation in (a); described in words here.
    id: "q33",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("The required 2-D representation of the prism:"),
          t("the cross-shaped prism drawn in 2-D, hidden edges dashed."),
        ],
      },
      {
        steps: [
          h("(b)(i)"),
          t("The cross section is: a rectangle."),
          h("(b)(ii)"),
          t("The cross section is: a cross (+) shape."),
        ],
      },
      {
        steps: [
          h("(c)"),
          t("$\\underline{\\text{The cross section obtained in (b)(ii) is a uniform cross section.}}$"),
        ],
      },
    ],
  },

  {
    id: "q34",
    boxes: [
      {
        steps: [
          m("a + (b - 180^\\circ) + (f - 180^\\circ) = 180^\\circ", "∠ sum of △"),
          m("a + b + f - 360^\\circ = 180^\\circ"),
          m("a + b + f = 180^\\circ + 360^\\circ"),
          m("= 540^\\circ"),
        ],
      },
      {
        steps: [
          m("c + d + e = 180^\\circ", "∠ sum of △"),
          m("\\therefore a + b + c + d + e + f"),
          m("= a + b + f + c + d + e"),
          m("= 540^\\circ + 180^\\circ"),
          m("= \\underline{\\underline{720^\\circ}}"),
          t("$\\therefore$ The answer is D."),
        ],
      },
    ],
  },

  {
    id: "q35",
    boxes: [
      {
        steps: [
          t("In $\\triangle ACF$,"),
          m("a + b + 90^\\circ = 180^\\circ", "∠ sum of △"),
          m("a + b = 180^\\circ - 90^\\circ"),
          m("= 90^\\circ"),
        ],
      },
      {
        steps: [
          t("In $\\triangle BEG$,"),
          m("c + d + 90^\\circ = 180^\\circ", "∠ sum of △"),
          m("c + d = 180^\\circ - 90^\\circ"),
          m("= 90^\\circ"),
          m("a + b + c + d = 90^\\circ + 90^\\circ"),
          m("= \\underline{\\underline{180^\\circ}}"),
          t("$\\therefore$ The answer is B."),
        ],
      },
    ],
  },

  {
    id: "q36",
    boxes: [{
      steps: [
        h("(a)"),
        t("In $\\triangle ABD$,"),
        m("\\because \\angle A + \\angle ABD + \\angle ADB = 180^\\circ", "∠ sum of △"),
        m("\\therefore x + x + x = 180^\\circ"),
        m("3x = 180^\\circ"),
        m("x = \\underline{\\underline{60^\\circ}}"),
        h("(b)"),
        m("\\angle BDC = x - 10^\\circ"),
        m("= 60^\\circ - 10^\\circ"),
        m("= \\underline{\\underline{50^\\circ}}"),
        t("In $\\triangle BCD$,"),
        m("\\because \\angle CBD + \\angle C + \\angle BDC = 180^\\circ", "∠ sum of △"),
        m("\\therefore \\angle CBD + 90^\\circ + 50^\\circ = 180^\\circ"),
        m("\\angle CBD + 140^\\circ = 180^\\circ"),
        m("\\angle CBD = \\underline{\\underline{40^\\circ}}"),
      ],
    }],
  },

  {
    id: "q37",
    boxes: [{
      steps: [
        t("In $\\triangle PQR$,"),
        m("\\angle QRP + \\angle RPQ + \\angle PQR = 180^\\circ", "∠ sum of △"),
        m("\\angle QRP + 50^\\circ + 90^\\circ = 180^\\circ"),
        m("\\angle QRP = 40^\\circ"),
        m("\\angle PRS = 73^\\circ - 40^\\circ"),
        m("= 33^\\circ"),
        t("In $\\triangle PRS$,"),
        m("\\angle SPR + \\angle PRS + \\angle PSR = 180^\\circ", "∠ sum of △"),
        m("\\angle SPR + 33^\\circ + 80^\\circ = 180^\\circ"),
        m("\\angle SPR = \\underline{\\underline{67^\\circ}}"),
      ],
    }],
  },

  {
    id: "q38",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("In $\\triangle ABD$,"),
          m("\\angle ABD + \\angle BDA + \\angle BAD = 180^\\circ", "∠ sum of △"),
          m("103^\\circ + x + (x + 17^\\circ) = 180^\\circ"),
          m("2x + 120^\\circ = 180^\\circ"),
          m("2x = 60^\\circ"),
          m("x = \\underline{\\underline{30^\\circ}}"),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("In $\\triangle ACD$,"),
          m("\\angle CAD + \\angle ACD + \\angle CDA = 180^\\circ", "∠ sum of △"),
          m("17^\\circ + y + 30^\\circ = 180^\\circ"),
          m("y + 47^\\circ = 180^\\circ"),
          m("y = \\underline{\\underline{133^\\circ}}"),
        ],
      },
    ],
  },

  {
    id: "q39",
    boxes: [{
      steps: [
        h("(a)"),
        t("(i) $\\angle ADB = 180^\\circ - 90^\\circ - 70^\\circ = 20^\\circ$"),
        t("(ii) $\\angle FCE = 180^\\circ - 60^\\circ - 60^\\circ = 60^\\circ$"),
        t("(iii) $\\angle CGD = 180^\\circ - 20^\\circ - 60^\\circ = 100^\\circ$"),
        h("(b)"),
        t("(i) $\\triangle ABD$"),
        t("(ii) $\\triangle CEF$"),
        t("(iii) $\\triangle CDG$"),
      ],
    }],
  },

  {
    id: "q40",
    boxes: [
      {
        w: 240,
        steps: [
          h("(a)"),
          t("In $\\triangle ABC$,"),
          m("\\angle BCA + \\angle BAC + \\angle ABC = 180^\\circ", "∠ sum of △"),
          m("\\angle BCA + \\angle BCA + 30^\\circ = 180^\\circ"),
          m("2\\angle BCA = 180^\\circ - 30^\\circ"),
          m("\\angle BCA = \\dfrac{150^\\circ}{2}"),
          m("\\angle BCA = 75^\\circ"),
          t("In $\\triangle BCE$,"),
          m("\\angle BCE + \\angle BEC + \\angle CBE = 180^\\circ", "∠ sum of △"),
          m("75^\\circ + 90^\\circ + \\angle CBE = 180^\\circ"),
          m("\\angle CBE = 15^\\circ"),
          m("\\therefore \\angle CBD = \\underline{\\underline{15^\\circ}}"),
        ],
      },
      {
        w: 240,
        steps: [
          h("(b)"),
          t("In $\\triangle BCD$,"),
          m("\\angle BDC + \\angle BCD + \\angle CBD = 180^\\circ", "∠ sum of △"),
          m("\\angle BDC + (75^\\circ + 75^\\circ) + 15^\\circ = 180^\\circ"),
          m("\\angle BDC = 15^\\circ"),
          m("\\therefore \\angle EDC = 15^\\circ"),
          m("\\because \\angle BAC + \\angle EDC = 75^\\circ + 15^\\circ"),
          m("= 90^\\circ"),
          t("$\\therefore$ $\\angle BAC$ and $\\angle EDC$ are complementary angles."),
        ],
      },
    ],
  },

  {
    id: "q41",
    boxes: [
      {
        w: 240,
        steps: [
          m("\\angle BAC = \\angle BAE - \\angle CAE"),
          m("= 90^\\circ - 58^\\circ"),
          m("= 32^\\circ"),
          m("\\angle CAD = \\angle BAD - \\angle BAC"),
          m("= 58^\\circ - 32^\\circ"),
          m("= \\underline{\\underline{26^\\circ}}"),
          t("In $\\triangle ABD$,"),
          m("\\angle ADB + \\angle ABD + \\angle BAD = 180^\\circ", "∠ sum of △"),
          m("\\angle ADB + 48^\\circ + 58^\\circ = 180^\\circ"),
          m("\\angle ADB = 74^\\circ"),
          m("\\therefore \\angle ADC = 74^\\circ"),
        ],
      },
      {
        w: 240,
        steps: [
          t("In $\\triangle ACD$,"),
          m("\\angle ACD + \\angle ADC + \\angle CAD = 180^\\circ", "∠ sum of △"),
          m("\\angle ACD + 74^\\circ + 26^\\circ = 180^\\circ"),
          m("\\angle ACD = 180^\\circ - 74^\\circ - 26^\\circ"),
          m("\\angle ACD = \\underline{\\underline{80^\\circ}}"),
        ],
      },
    ],
  },
];

// Q1–Q14 keep their original look, which the reader prefers: one vertical run
// of step buttons under the question's number, and the working exactly in its
// printed region. `fixed` turns off the automatic placement of both.
const UNDER = {
  q1: [32, 502], q2: [302, 502],
  q3: [32, 662], q4: [302, 662],
  q5: [32, 98], q6: [302, 98],
  q7: [32, 300], q8: [302, 300],
  q9: [32, 472], q10: [302, 472],
  q11: [32, 624], q12: [302, 624],
  q13: [32, 92], q14: [302, 92],
};
const FIVE = new Set(["q7", "q8", "q13"]);

// Every other answer finds its own clear spot on the page (see answers.js), so
// no question hard-codes where the working or the buttons go. A few still run a
// shade smaller so a step that only just spills stays inside its blank.
const TALL = new Set(["q8", "q9", "q10", "q13"]);
const SCALE = { q8: 0.8, q10: 0.92, q11: 0.9, q12: 0.88, q29: 0.78, q30: 0.75, q36: 0.82, q40: 0.62, q41: 0.65 };
for (const s of SOLUTIONS) {
  if (UNDER[s.id]) {
    s.fixed = true;
    s.ctlAt = UNDER[s.id];
    s.ctlRows = FIVE.has(s.id) ? 5 : 4;
    if (TALL.has(s.id)) s.pack = true;
  } else {
    s.ctlAt = "auto";
    s.pack = true;
  }
  if (SCALE[s.id]) s.scale = SCALE[s.id];
}
