// The moving drawings. Each story has three beats: the before, the work with
// nobody there, and the result. The same drawing is rendered once per beat, so
// without motion it reads as three stills; story.js plays them as one.
//
// Anything that changes is wrapped in one of these. Lists hold one value per beat.
//   a(states, drawing)     moves from beat to beat: o opacity, t transform,
//                          d delay and ms length in milliseconds, p distance
//                          along `path`; ease "pop" overshoots, "walk" is
//                          steady, "even" keeps pace with a line being drawn
//   pen(d, colour, width)  a line that draws itself on
//   k(states, drawing)     o and t hold still in each beat; the keyframes named
//                          in k (see story.css) carry it from one to the next
//   walking(steps, ...)    the two-step bob, while its owner is on the move
//   ambient(name, ...)     the one quiet movement left when the story is over
const DARK = "#171411";
const ROOM = "#201c18";
const WARM = "#3b2c20";
const PANEL = "#2b241e";
const CREAM = "#f6f0e5";
const AMBER = "#ffbb68";
const BROWN = "#6b5747";
const RUST = "#c8693a";
const NIGHT = "#2f2a33";
const DUSK = "#8f4a2a";
const DAWN = "#e6b47c";
const INK = "#251b14";
const RED = "#ef8a62";
const DONE = "#934019";
const MUTED = "#c3b4a4";

// Milliseconds for each beat
const LENGTHS = {
  evening: [3000, 4500, 3600],
  night: [2400, 5800, 3800],
  thread: [2200, 3800, 5000],
  bugs: [2200, 6800, 3200],
  roadmap: [2400, 6800, 3400],
  buyer: [2600, 4600, 4200],
};
const LENGTH = [2600, 5600, 3400];

const vars = (name, values, none) => [0, 1, 2].map((i) => `--${name}${i + 1}:${values?.[i] ?? none}`);
const times = (name, values) => vars(name, values?.map((n) => `${n}ms`), "0ms");
const a = ({ o, t, d, ms, ease, path, p }, inner) => {
  const style = [
    ...vars("o", o, 1),
    ...vars("t", t, "none"),
    ...times("d", d),
    `--ms:${ms ?? 600}ms`,
    ...(path ? [`offset-path:path('${path}')`, "offset-rotate:0deg", ...vars("p", p, "0%")] : []),
  ].join(";");
  const names = ["a", ease, path && "along"].filter(Boolean).join(" ");
  return `<g class="${names}" style="${style}">${inner}</g>`;
};
const k = ({ o, t, k: frames, about }, inner) =>
  `<g class="${about ? `k ${about}` : "k"}" style="${[...vars("o", o, 1), ...vars("t", t, "none"), ...vars("k", frames, "none")].join(";")}">${inner}</g>`;
// steps, d and ms per beat: how many steps, when they start, how long they take
const walking = ({ steps, d, ms }, inner) => {
  const pace = steps.map((n, i) => (n ? Math.round(ms[i] / n) : 1));
  return `<g class="bob" style="${[...vars("n", steps, 0), ...times("d", d), ...times("m", pace)].join(";")}">${inner}</g>`;
};
const ambient = (name, inner) => `<g class="ambient ${name}">${inner}</g>`;

const move = (x, y = 0) => `translate(${x}px,${y}px)`;
const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
const line = (d, stroke = CREAM, width = 4, more = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" ${more}/>`;
const pen = (d, stroke, width, { on = [0, 1, 1], d: delay, ms = 400 } = {}) =>
  `<path class="pen" pathLength="1" d="${d}" stroke="${stroke}" stroke-width="${width}" style="${[...vars("o", on, 1), ...vars("s", on.map((n) => (n ? 0 : 1)), 0), ...times("d", delay), `--ms:${ms}ms`].join(";")}"/>`;
const box = (x, y, w, h, fill, r = 6, more = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const edge = (stroke = CREAM, width = 4) => `stroke="${stroke}" stroke-width="${width}"`;
const dot = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
let glows = 0;
const glow = (x, y, rx, ry, opacity) =>
  `<radialGradient id="glow-${++glows}"><stop stop-color="${AMBER}"/><stop offset="1" stop-color="${AMBER}" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#glow-${glows})" opacity="${opacity}"/>`;
const tickPath = (x, y, s = 1) => `M${x - 9 * s} ${y}l${6 * s} ${7 * s} ${12 * s}-${14 * s}`;
const tick = (x, y, stroke = AMBER, s = 1, w = 5) => line(tickPath(x, y, s), stroke, w);
const cross = (x, y, stroke = RUST, s = 1, w = 5) =>
  line(`M${x - 7 * s} ${y - 7 * s}l${14 * s} ${14 * s}M${x + 7 * s} ${y - 7 * s}l-${14 * s} ${14 * s}`, stroke, w);
// Something arrives: it grows a little too far, then settles
const arrive = (on, d, inner, ms = 420) =>
  a({ o: on, t: on.map((n) => (n ? "none" : "scale(.55)")), d, ms, ease: "pop" }, inner);
// A tick arrives and is written at the same time
const ticked = (x, y, stroke, s, w, on, d) =>
  arrive(on, d, pen(tickPath(x, y, s), stroke, w, { on, d: d?.map((n) => n + 60), ms: 260 }));

// People are a head and a coat: anybody, seen from across the room.
const legs = (length, gap, width) =>
  `<path class="leg" d="M${-gap} ${-length}V0" stroke="${BROWN}" stroke-width="${width}"/><path class="leg other" d="M${gap} ${-length}V0" stroke="${BROWN}" stroke-width="${width}"/>`;
const coat = (x, y, h) =>
  `${dot(x, y, 20, CREAM)}<path d="M${x - 30} ${y + h}V${y + 58}a30 30 0 0 1 60 0V${y + h}Z" fill="${RUST}"/>`;
const bust = (x, y) => coat(x, y, 86);
// Both stand on their own origin, the floor between the feet
const person = () => `${legs(46, 11, 11)}${coat(0, -130, 86)}`;
// What is held hangs on the hand: it takes every move of the body and the arm,
// and "level" turns against the arm to keep it upright.
const sitter = (legStates, armStates, { held = "", level = {}, lean = {}, turn = {} } = {}) =>
  `${k(legStates, legs(122, 13, 12))}${k(lean, coat(0, -270, 152))}${k(turn, at(26, -200, k(armStates, `${line("M0 0H44", RUST, 14)}${held && at(44, 0, k(level, held))}`)))}`;

const mugShape = (x, y) =>
  `<path d="M${x} ${y}h30v20a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11Z" fill="${CREAM}"/>${line(`M${x + 30} ${y + 6}h4a7 7 0 0 1 0 14h-4`, CREAM, 4)}`;
const steam = (x, y, stroke = CREAM) =>
  ambient("steam", `<path d="M${x + 9} ${y - 8}c-6-7 6-12 0-20" stroke="${stroke}" stroke-width="3.5" opacity=".75"/>`) +
  ambient("steam late", `<path d="M${x + 21} ${y - 8}c-6-7 6-12 0-20" stroke="${stroke}" stroke-width="3.5" opacity=".75"/>`);
const chair = (x, y, turn) =>
  `${k({ ...turn, about: "middle" }, `<path d="M${x} ${y}a28 28 0 0 1 28 28v70h-56v-70a28 28 0 0 1 28-28Z" fill="${BROWN}"/>`)}${box(x - 40, y + 106, 80, 14, BROWN, 7)}${line(`M${x} ${y + 120}v26M${x - 24} ${y + 158}l24-12 24 12`, BROWN, 7)}`;
const laptop = (x, y, screen) =>
  `${box(x, y, 150, 98, DARK, 8, edge())}<path d="M${x - 18} ${y + 110}l16-12h154l16 12Z" fill="${CREAM}"/>${screen}`;
// A finished change: a page with a tick on it.
const change = (x, y, s = 1) =>
  at(x, y, `<g transform="scale(${s})">${box(0, 0, 118, 72, CREAM, 5)}${line("M46 20h54M46 36h40M46 52h48", BROWN, 5)}${tick(24, 36, DONE, 1.1, 6)}</g>`);
// The factory: the same small engine wherever it turns up. It turns only at work.
const engine = (x, y) =>
  at(x, y, `${box(0, 0, 92, 92, AMBER, 10)}<g class="spokes">${line("M46 22v48M22 46h48M29 29l34 34M63 29l-34 34", INK, 5)}</g>${dot(46, 46, 9, INK)}`);
const stars = (points) => line(points.map(([x, y]) => `M${x} ${y}h.1`).join(""), CREAM, 4);
const moon = (x, y) => `<path d="M${x} ${y}a26 26 0 1 1-28-36a21 21 0 0 0 28 36Z" fill="${CREAM}"/>`;
const sun = (x, y) =>
  `${dot(x, y, 24, AMBER)}${line(`M${x} ${y - 36}v-10M${x + 26} ${y - 26}l7-7M${x - 26} ${y - 26}l-7-7M${x + 36} ${y}h10M${x - 36} ${y}h-10`, AMBER, 4)}`;

// Words inside a drawing. The line under it has to make sense without them.
const say = (x, y, words, size = 22, fill = CREAM, more = "") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${more}>${words}</text>`;
const caret = (x, y, stroke) => ambient("caret", line(`M${x} ${y}v26`, stroke, 3));

const svg = (h, inner, top = 0) =>
  `<svg viewBox="0 ${top} 560 ${h - top}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect y="${top}" width="560" height="${h - top}" fill="${ROOM}"/>${inner}</svg>`;

const scenes = {
  // The cup leaves with its owner, and comes back full
  evening: (id) => {
    const rows = [268, 287, 306, 325];
    const wide = [62, 78, 56, 70];
    const steps = { steps: [4, 0, 4], d: [1410, 0, 290], ms: [1290, 0, 1330] };
    return svg(
      460,
      `<clipPath id="${id}"><rect x="60" y="48" width="190" height="196" rx="4"/></clipPath>
      ${a({ o: [0, 0, 1], ms: 1600 }, `${box(0, 0, 560, 460, WARM, 0)}<path d="M60 244H250L400 460H190Z" fill="${DAWN}" opacity=".14"/>`)}
      <g clip-path="url(#${id})">${box(60, 48, 190, 196, NIGHT, 0)}
      ${a({ o: [1, 0, 0], ms: 1200 }, box(60, 48, 190, 196, DUSK, 0))}
      ${a({ o: [0, 0, 1], ms: 1400 }, box(60, 48, 190, 196, DAWN, 0))}
      ${a({ o: [1, 0, 0], t: [move(0), move(0, 70), move(0, 70)], ms: 1200 }, dot(110, 214, 26, AMBER))}
      ${a({ o: [0, 1, 0], ms: 900 }, stars([[84, 78], [122, 104], [100, 176], [188, 170], [226, 200], [132, 214]]))}
      ${a({ o: [0, 1, 0], ms: 700 }, a({ t: [move(-96, 44), move(0), move(0)], ms: 4200 }, moon(216, 112)))}
      ${a({ o: [0, 0, 1], t: [move(0, 90), move(0, 90), move(0)], ms: 1600 }, dot(204, 120, 28, "#fff6e6"))}</g>
      <rect x="60" y="48" width="190" height="196" rx="4" ${edge()}/>${line("M155 48V244M60 146H250")}
      ${a({ o: [0, 1, 0], d: [0, 200, 0] }, glow(327, 300, 190, 130, 0.3))}
      ${line("M452 356V214l-66-52", CREAM, 6)}<path d="M398 142l-44 36 36 24Z" fill="${BROWN}"/>
      ${k({ o: [1, 0, 0], k: ["lamp-off"] }, `<path d="M398 142l-44 36 36 24Z" fill="${AMBER}"/><path d="M372 190L236 352H440Z" fill="${AMBER}" opacity=".16"/>`)}
      ${line("M428 356h48", CREAM, 8)}${line("M36 360H524M70 360V446M490 360V446", CREAM, 6)}
      ${a({ o: [0, 1, 0], d: [0, 200, 0] }, glow(327, 361, 170, 8, 0.9))}
      ${laptop(
        252,
        246,
        a(
          { o: [1, 1, 0], d: [0, 0, 2250], ms: 200 },
          rows
            .map((y, i) => {
              const typed = line(`M272 ${y}h${wide[i]}`, BROWN, 6, i === 3 ? 'pathLength="1" class="typed"' : "");
              const d = [0, 500 + i * 900, 0];
              return typed + pen(`M272 ${y}h${wide[i]}`, AMBER, 6, { d, ms: 420 }) + ticked(374, y, CREAM, 0.6, 3.5, [0, 1, 1], [0, d[1] + 380, 0]);
            })
            .join(""),
        ) + a({ o: [0, 0, 1], t: ["scaleY(0)", "scaleY(0)", "none"], d: [0, 0, 2350], ms: 460, ease: "pop" }, change(268, 259)),
      )}
      ${k(
        { t: [move(132, 506), move(-110, 446), move(132, 506)], k: ["leave", "none", "return"] },
        walking(
          steps,
            sitter({ o: [0, 1, 0], k: ["legs-out", "none", "legs-in"] }, { t: ["rotate(33deg)", "rotate(45deg)", "rotate(33deg)"], k: ["arm-out", "none", "arm-in"] }, {
              held: `${mugShape(-1, -6)}${k({ o: [0, 0, 1] }, steam(-1, -6))}`,
              level: { t: ["rotate(-33deg)", "rotate(-45deg)", "rotate(-33deg)"], k: ["level-out", "none", "level-in"] },
              lean: { t: ["none", "none", "rotate(2deg)"], k: ["none", "none", "lean-in"] },
              turn: { t: ["none", "scaleX(-1)", "none"], k: ["turn-round", "none", "turn-back"] },
            }),
        ),
      )}
      ${chair(132, 278, { t: ["none", "scaleX(.8)", "none"], k: ["swivel", "none", "swivel-back"] })}`,
    );
  },

  // Downstairs builds while upstairs sleeps
  night: (id) =>
    svg(
      400,
      `<clipPath id="${id}"><rect width="560" height="372"/></clipPath><g clip-path="url(#${id})">
      ${box(0, 0, 560, 400, NIGHT, 0)}${a({ o: [0, 0, 1], ms: 1600 }, box(0, 0, 560, 400, DAWN, 0))}
      ${a({ o: [1, 1, 0], ms: 900 }, stars([[40, 60], [110, 34], [200, 26], [370, 36], [450, 24], [524, 90], [30, 180], [534, 200]]))}
      ${a({ o: [1, 1, 0], ms: 700 }, a({ t: [move(0), move(420, -14), move(420, -14)], ms: 5200 }, moon(76, 104)))}
      ${a({ o: [0, 0, 1], t: [move(0, 120), move(0, 120), move(0)], ms: 1600 }, sun(58, 96))}</g>
      ${line("M0 372H560", BROWN, 6)}
      <path d="M84 158L280 44L476 158V370H84Z" fill="${ROOM}" ${edge(CREAM, 6)}/>
      ${a({ o: [0, 0, 1], ms: 1600 }, `<path d="M87 160L280 48L473 160V367H87Z" fill="${WARM}"/>`)}
      ${a({ o: [1, 0, 0], ms: 300 }, `<path d="M190 235L112 330H268Z" fill="${AMBER}" opacity=".2"/>`)}
      ${a({ o: [0, 1, 0] }, glow(229, 304, 84, 60, 0.35))}
      ${line("M84 232H476", CREAM, 5)}${line("M190 234v8", CREAM, 5)}${line("M180 244h20", AMBER, 6)}
      ${line("M276 367V212M298 367V212M276 226h22M276 250h22M276 274h22M276 298h22M276 322h22M276 346h22", BROWN, 5)}
      <g transform="translate(0 -28)">${line("M304 252v-52M304 236H444M444 252v-30", BROWN, 7)}${box(310, 214, 38, 18, CREAM, 8)}</g>
      ${line("M112 332H268M126 332v36M254 332v36", CREAM, 5)}${a({ o: [0, 1, 0] }, glow(229, 333, 56, 5, 0.9))}
      ${box(196, 276, 66, 48, DARK, 6, edge(CREAM, 4))}
      ${a({ o: [1, 1, 0], d: [0, 0, 2300], ms: 200 }, line("M210 292h30M210 306h20", AMBER, 5))}
      ${arrive([0, 0, 1], [0, 0, 2400], `${box(204, 283, 50, 34, CREAM, 3)}${tick(229, 300, DONE, 0.9, 5)}`)}
      ${k(
        {
          t: ["translate(150px,395px) rotate(0deg) scale(.45)", "translate(450px,188px) rotate(-90deg) scale(.45)", "translate(150px,395px) rotate(0deg) scale(.45)"],
          k: ["none", "to-bed", "from-bed"],
        },
        walking({ steps: [0, 3, 3], d: [0, 406, 1064], ms: [0, 870, 760] }, sitter({ o: [0, 0, 0], k: ["none", "night-legs-out", "night-legs-in"] }, { t: ["rotate(33deg)", "rotate(80deg)", "rotate(20deg)"], k: ["none", "arm-down", "arm-up"] }, {
          held: k({ o: [0, 0, 1], k: ["none", "none", "with-cup"] }, `${mugShape(-4, 11)}${steam(-4, 11)}`),
          level: { t: ["none", "none", "rotate(-20deg)"], k: ["none", "none", "level-up"] },
        })),
      )}
      ${k({ about: "from-right", t: ["scaleX(0)", "none", "scaleX(0)"], k: ["none", "blanket-on", "blanket-off"] }, `<path d="M348 208v-20a18 18 0 0 1 18-18h58a18 18 0 0 1 18 18v20Z" fill="#a95530"/>`)}
      ${pen("M360 146h14l-14 14h14", BROWN, 4, { on: [0, 1, 0], d: [0, 2900, 0] })}${pen("M384 118h18l-18 18h18", BROWN, 4, { on: [0, 1, 0], d: [0, 3300, 0] })}
      <g transform="translate(150 243) scale(.45)">${chair(0, 0 + 80, {})}</g>
      ${[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]
        .map(([c, r], i) =>
          a(
            { o: i ? [0, 1, 1] : [1, 1, 1], t: i ? [move(0, -20), move(0), move(0)] : null, d: [0, 2300 + i * 520, 0], ms: 380, ease: "pop" },
            box(310 + c * 46, 336 - r * 32, 42, 28, i % 2 ? "#e0a052" : AMBER, 3),
          ),
        )
        .join("")}
      ${arrive([0, 0, 1], [0, 0, 700], `${dot(377, 286, 18, CREAM)}${pen(tickPath(377, 286, 0.9), DONE, 5, { on: [0, 0, 1], d: [0, 0, 850] })}`)}`,
    ),

  // The small jobs leave the desk, and the idea comes down to it
  chores: () => {
    const kinds = [
      line("M22 32V13M14 20l8-8 8 8", CREAM, 4),
      line("M13 31l12-12M30 12a7 7 0 1 0 2 9l-6 1-2-5Z", CREAM, 4),
      line("M17 10v10l-7 13h24l-7-13V10M14 10h16", CREAM, 4),
      line("M12 14h20M12 22h20M12 30h12", CREAM, 4),
    ];
    const from = [[132, 214], [180, 214], [132, 166], [180, 166]];
    const to = [[424, 290], [474, 290], [424, 242], [474, 242]];
    const rays = line("M168 38v-14M218 58l10-10M118 58l-10-10M232 102h14M104 102H90", AMBER, 4);
    return svg(
      400,
      `${line("M0 372H560", BROWN, 5)}
      ${a({ o: [0, 0, 1], d: [0, 0, 500], ms: 900 }, `<path d="M220 214L100 262H232Z" fill="${AMBER}" opacity=".12"/>`)}
      ${line("M30 262H232M48 262v108M214 262v108", CREAM, 6)}
      ${line("M396 338H540M414 338v32M522 338v32", CREAM, 6)}
      ${a({ o: [0.22, 0.4, 1], t: [move(0, 8), move(0, 8), move(52, 40)], ms: 900, d: [0, 0, 300], ease: "pop" }, `<path d="M182 134c-20-14-28-30-28-46a38 38 0 0 1 76 0c0 16-8 32-28 46Z" transform="translate(-24 14)" fill="${AMBER}"/>${line("M156 160h24M160 172h16", CREAM, 5)}${ambient("breathe", rays)}`)}
      ${a({ t: [move(0), move(0), move(6)] }, bust(78, 172))}
      ${from
        .map(([x, y], i) => {
          const n = [2, 3, 0, 1][i];
          return a(
            { t: [move(x, y), move(...to[i]), move(...to[i])], d: [0, 500 + n * 950, 0], ms: 1100 },
            `${box(0, 0, 44, 44, PANEL, 5, edge(BROWN, 3))}${kinds[i]}${arrive([0, 1, 1], [0, 1350 + n * 950, 0], `${box(0, 0, 44, 44, PANEL, 5, edge(AMBER, 3))}${pen(tickPath(22, 22), AMBER, 5, { d: [0, 1450 + n * 950, 0], ms: 260 })}`)}`,
          );
        })
        .join("")}
      ${line("M262 372v-34h108v34", CREAM, 5)}${engine(270, 244)}`,
    );
  },

  // Red, green, red; then the cause
  flaky: () => {
    const grid = [];
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 7; c++) if (r !== 2 || c !== 4) grid.push(dot(54 + c * 40, 96 + r * 40, 8, BROWN));
    const lens = `${dot(214, 176, 52, ROOM, `${edge(CREAM, 6)} fill-opacity=".9"`)}${line("M252 214l58 58", CREAM, 13)}`;
    return svg(
      400,
      `${box(26, 66, 296, 220, PANEL, 10)}${grid.join("")}
      ${a({ o: [1, 1, 0] }, dot(214, 176, 11, "none", `${edge(RED, 4)} stroke-dasharray="5 6" class="blink"`))}
      ${arrive([0, 0, 1], [0, 0, 300], `${dot(214, 176, 15, AMBER)}${pen(tickPath(214, 176, 0.7), INK, 4, { on: [0, 0, 1], d: [0, 0, 420] })}`)}
      ${box(382, 66, 150, 158, PANEL, 10)}
      ${a({ o: [1, 1, 0] }, `${dot(457, 134, 42, RED)}${cross(457, 134, INK, 2, 9)}`)}
      ${arrive([0, 0, 1], [0, 0, 800], `${dot(457, 134, 42, AMBER)}${pen(tickPath(457, 134, 2), INK, 9, { on: [0, 0, 1], d: [0, 0, 950] })}`)}
      ${a({ o: [1, 0.45, 0] }, [false, true, false, true].map((ok, i) => `<g class="run" style="--i:${i}">${ok ? tick(414 + i * 32, 202, AMBER, 0.8, 5) : cross(414 + i * 32, 202, RED, 0.8, 5)}</g>`).join(""))}
      ${[0, 1, 2, 3].map((i) => ticked(414 + i * 32, 202, AMBER, 0.8, 5, [0, 0, 1], [0, 0, 1150 + i * 260])).join("")}
      ${line("M0 372H560", BROWN, 5)}
      ${line("M452 372v-66h64v66", CREAM, 5)}<g class="press">${dot(484, 294, 14, RUST)}</g>
      ${a({ t: [move(400, 370), move(620, 370), move(620, 370)], ms: 1500, ease: "walk" }, walking({ steps: [0, 4, 0], d: [], ms: [0, 1500, 0] }, `${person()}<g class="press">${line("M24-64l46-14", RUST, 14)}</g>`))}
      ${k(
        { o: [0, 1, 1], t: [move(-150, 50), move(0), move(84, 76)], k: ["none", "search", "settle"] },
        ambient("sway", `${lens}${a({ o: [0, 1, 0], d: [0, 3300, 0], ms: 300 }, `${line("M178 162c26 0 40 28 72 28", AMBER, 5)}${line("M178 190c26 0 40-28 72-28", RED, 5)}${dot(214, 176, 7, CREAM)}`)}`),
      )}`,
    );
  },

  // A list, a week away, a finished list
  break: (id) => {
    const y = (i) => 84 + i * 40;
    const wide = [104, 82, 112, 90];
    const suitcase = (x) => `${box(x, -44, 52, 40, AMBER, 6)}${line(`M${x + 16} -44v-10h20v10`, AMBER, 5)}`;
    return svg(
      400,
      `<clipPath id="${id}"><rect x="262" y="48" width="272" height="318" rx="10"/></clipPath>
      ${line("M0 372H560", BROWN, 5)}${box(30, 48, 196, 176, PANEL, 8, edge(CREAM, 4))}
      ${[0, 1, 2, 3]
        .map((i) => {
          const d = [0, 1300 + i * 1100, i === 3 ? 200 : 0];
          const on = [0, i < 3 ? 1 : 0, 1];
          return `${dot(58, y(i), 11, ROOM, edge(BROWN, 3))}${line(`M86 ${y(i)}h${wide[i]}`, BROWN, 7)}${pen(`M86 ${y(i)}h${wide[i]}`, AMBER, 7, { on, d })}${arrive(on, d.map((n) => n + 250), `${dot(58, y(i), 11, AMBER)}${tick(58, y(i), INK, 0.6, 4)}`)}`;
        })
        .join("")}
      ${a({ o: [0.35, 1, 0.45], ms: 900 }, `<g clip-path="url(#${id})">${box(262, 48, 272, 318, "#dcbf97", 0)}${box(262, 48, 272, 178, "#f0d9b4", 0)}${dot(480, 104, 26, AMBER)}${ambient("waves", line("M194 222c22-14 46-14 68 0s46 14 68 0 46-14 68 0 46 14 68 0 46-14 68 0 46 14 68 0", "#7f8f96", 9))}${line("M414 340L382 152", BROWN, 7)}<path d="M296 178a88 88 0 0 1 172-30Z" fill="${RUST}"/></g>`)}
      ${a({ o: [0, 1, 0], d: [0, 1100, 0] }, `${bust(340, 240)}${line("M316 326h74", BROWN, 9)}${mugShape(424, 304)}`)}
      ${a({ t: [move(118, 370), move(-110, 370), move(118, 370)], d: [0, 0, 200], ms: 1300, ease: "walk" }, walking({ steps: [0, 4, 4], d: [0, 0, 200], ms: [0, 1300, 1300] }, `${person()}${k({ o: [1, 1, 0] }, suitcase(34))}${k({ o: [0, 0, 1] }, suitcase(-88))}${pen("M22-72l26-34", RUST, 14, { on: [0, 0, 1], d: [0, 0, 1700] })}`))}`,
    );
  },

  // The meeting takes you; the error does not wait for you to come back
  meetings: () =>
    svg(
      400,
      `${line("M0 372H560", BROWN, 5)}${line("M20 306H216M36 306v64M200 306v64", CREAM, 6)}
      ${dot(118, 92, 40, PANEL, edge(CREAM, 4))}${line("M118 92v-20", CREAM, 5)}
      <g transform="translate(118 92)">${a({ t: ["rotate(0deg)", "rotate(300deg)", "rotate(330deg)"], ms: 5000, ease: "walk" }, ambient("minute", line("M0 0V-30", AMBER, 4)))}</g>
      ${laptop(
        44,
        196,
        `${a({ o: [1, 0, 0], ms: 300, d: [0, 900, 0] }, `<path d="M119 216l28 50H91Z" fill="${RED}"/>${line("M119 234v14M119 257h.1", INK, 5)}`)}
        ${a({ o: [1, 1, 0] }, [218, 236, 254, 272].map((yy, i) => pen(`M64 ${yy}h${[70, 96, 58, 84][i]}`, AMBER, 6, { on: [0, 1, 1], d: [0, 1500 + i * 850, 0] })).join(""))}
        ${a({ o: [0, 0, 1], t: ["scaleY(0)", "scaleY(0)", "none"], d: [0, 0, 1500], ms: 460, ease: "pop" }, change(60, 209))}`,
      )}
      <path d="M300 370V72h236v298" fill="${PANEL}" ${edge(CREAM, 6)}/>
      ${box(378, 104, 138, 120, ROOM, 4, edge(CREAM, 4))}
      ${a({ o: [0.5, 1, 0.5] }, `${dot(478, 172, 17, BROWN)}<path d="M452 222v-6a26 26 0 0 1 52 0v6Z" fill="${BROWN}"/>`)}
      ${a({ o: [0, 1, 0], t: [move(-20), move(0), move(-20)], d: [0, 1300, 0], ms: 400 }, `${dot(420, 172, 17, CREAM)}<path d="M394 222v-6a26 26 0 0 1 52 0v6Z" fill="${RUST}"/>`)}
      ${[0, 1, 2].map((i) => arrive([0, 1, 0], [0, 1900 + i * 900, 0], `${box(388 + i * 40, 44 - (i % 2) * 12, 34, 24, CREAM, 8)}${line(`M${397 + i * 40} ${56 - (i % 2) * 12}h16`, BROWN, 4)}`)).join("")}
      ${box(312, 214, 52, 154, DARK, 3)}
      ${a({ o: [1, 0, 1], d: [0, 1250, 0], ms: 1 }, a({ t: ["translate(258px,370px) scale(1)", "translate(338px,366px) scale(.85)", "translate(250px,370px) scale(1)"], d: [0, 150, 300], ms: 850, ease: "walk" }, walking({ steps: [0, 3, 3], d: [0, 150, 300], ms: [0, 850, 850] }, person())))}
      ${a({ t: ["scaleX(0)", "none", "scaleX(0)"], d: [0, 1000, 0], ms: 260, ease: "door" }, `${box(312, 214, 52, 154, BROWN, 3)}${dot(354, 294, 4, CREAM)}`)}`,
    ),

  // From minding a script to writing down where it must stop
  loops: () => {
    const track = "M210 96H416a76 76 0 0 1 0 152H210a76 76 0 0 1 0-152Z";
    return svg(
      400,
      `${line("M0 372H560", BROWN, 5)}
      ${a({ o: [1, 0, 0] }, `${dot(330, 212, 62, PANEL, `${edge(BROWN, 18)} stroke-dasharray="20 19"`)}${dot(330, 212, 46, PANEL)}${cross(330, 212, RED, 2, 9)}${line("M406 128l18-18M424 168h24M380 104l4-26", RED, 6)}`)}
      ${pen(track, BROWN, 6, { d: [0, 500, 0], ms: 1600 })}
      ${arrive([0, 1, 1], [0, 1000, 0], `${dot(210, 96, 27, PANEL, edge(AMBER, 4))}<path d="M202 83l22 13-22 13Z" fill="${AMBER}"/>`)}
      ${arrive([0, 1, 1], [0, 2100, 0], `${box(296, 66, 56, 60, PANEL, 6, edge(CREAM, 4))}${pen("M310 84h28M310 96h28M310 108h18", CREAM, 4, { d: [0, 2300, 0] })}`)}
      ${arrive([0, 1, 1], [0, 3200, 0], `${line("M462 248v-52M522 248v-52", CREAM, 6)}${box(452, 176, 80, 22, AMBER, 3)}${line("M470 196l12-18M492 196l12-18M514 196l12-18", INK, 5)}`)}
      ${a({ o: [0, 0, 1], path: track, p: ["0%", "0%", "32%"], ms: 1700 }, ambient("breathe", dot(0, 0, 15, RUST, edge(CREAM, 4))))}
      ${arrive([0, 0, 1], [0, 0, 1900], `${box(156, 268, 104, 48, CREAM, 8)}<path d="M158 282l-14 10 14 10Z" fill="${CREAM}"/>${line("M176 292h26", BROWN, 6)}${pen(tickPath(232, 292), DONE, 6, { on: [0, 0, 1], d: [0, 0, 2100] })}`)}
      ${a({ t: [move(158, 370), move(98, 370), move(98, 370)], ms: 700, ease: "walk" }, walking({ steps: [0, 2, 0], d: [], ms: [0, 700, 0] }, `${person()}${a({ o: [1, 0, 0], ms: 250 }, `<g class="wrench">${line("M32-108l66-34", CREAM, 9)}${dot(104, -146, 13, "none", `${edge(CREAM, 7)} stroke-dasharray="54 28"`)}</g>`)}`))}
      ${arrive([0, 1, 0], [0, 750, 0], `${box(130, 276, 60, 74, CREAM, 4)}${pen("M142 294h34M142 310h26M142 326h30", BROWN, 5, { d: [0, 1000, 0], ms: 2400 })}`)}`,
    );
  },

  // One job, from your sentence to your decision
  job: () =>
    svg(
      400,
      `${line("M0 372H560", BROWN, 5)}${line("M178 330H424M196 330v40M406 330v40", CREAM, 6)}
      ${a({ o: [1, 0, 0], t: [move(0), move(68), move(68)], ms: 800 }, `${box(134, 240, 62, 78, CREAM, 4)}${line("M146 260h36M146 278h28M146 296h34", BROWN, 5)}`)}
      ${engine(196, 232)}
      ${line("M330 326V214a34 34 0 0 1 68 0V326", CREAM, 8)}
      ${box(312, 128, 104, 42, PANEL, 8, edge(CREAM, 4))}
      ${arrive([0, 1, 0.5], [0, 2300, 0], cross(342, 149, RED, 1, 6))}
      ${ticked(386, 149, AMBER, 1.1, 6, [0, 1, 1], [0, 4100, 0])}
      ${a({ o: [0, 1, 0], t: [move(0), move(92), move(92)], d: [0, 1300, 0], ms: 900 }, change(222, 286, 0.5))}
      ${line("M434 306H552M446 306v64M540 306v64", CREAM, 5)}
      ${arrive([0, 0, 1], [0, 0, 300], change(442, 238, 0.82))}
      ${a({ t: [move(84, 370), move(-110, 370), move(-110, 370)], d: [0, 700, 0], ms: 900, ease: "walk" }, walking({ steps: [0, 3, 0], d: [0, 700, 0], ms: [0, 900, 0] }, `${person()}${line("M24-66l34-22", RUST, 14)}`))}
      ${a({ t: [move(110), move(110), move(0)], d: [0, 0, 500], ms: 900, ease: "walk" }, walking({ steps: [0, 0, 3], d: [0, 0, 500], ms: [0, 0, 900] }, `${dot(492, 176, 20, CREAM)}<path d="M462 234a30 30 0 0 1 60 0Z" fill="${RUST}"/>`))}
      ${arrive([0, 0, 1], [0, 0, 1600], ambient("float", `${box(438, 84, 104, 46, CREAM, 8)}<path d="M484 128l10 14 10-14Z" fill="${CREAM}"/>${line("M458 107h22", BROWN, 6)}${pen(tickPath(514, 107), DONE, 6, { on: [0, 0, 1], d: [0, 0, 1800] })}`))}`,
      64,
    ),

  // Four polite messages, and somebody who nearly replies
  thread: () => {
    const row = (y, day, words, width, beat, d) => {
      const on = [0, 1, 2].map((i) => (i >= beat ? 1 : 0));
      const delay = [0, 1, 2].map((i) => (i === beat ? d : 0));
      return `${a({ o: on, d: delay, ms: 300 }, say(32, y + 34, day, 20, MUTED))}${arrive(on, delay, `<path d="M${168 + 16} ${y}h${width - 32}a16 16 0 0 1 16 16v20a16 16 0 0 1-16 16h${32 - width}a12 12 0 0 1-12-12v-24a16 16 0 0 1 12-16Z" fill="${CREAM}"/>${say(190, y + 34, words, 22, INK)}`)}`;
    };
    return svg(
      460,
      `${row(36, "Monday", "Any news on the sign-in bug?", 344, 0, 300)}
      ${row(116, "Tuesday", "The customer is asking again.", 344, 1, 300)}
      ${row(196, "Wednesday", "Just checking you saw this.", 330, 1, 2000)}
      ${row(276, "Thursday", "Any update?", 164, 2, 300)}
      ${arrive([0, 0, 1], [0, 0, 1300], box(168, 368, 136, 56, PANEL, 16, edge(BROWN, 3)))}
      ${k({ o: [0, 0, 0], k: ["none", "none", "give-up"] }, [0, 1, 2].map((i) => `<g class="typing" style="--i:${i}">${dot(208 + i * 28, 396, 7, CREAM)}</g>`).join(""))}
      ${a({ o: [0, 0, 1], d: [0, 0, 4300], ms: 200 }, caret(192, 383, AMBER))}`,
    );
  },

  // Six recorded errors in, six ticked changes out; the fourth takes its time
  bugs: () => {
    const slip = `${box(0, 0, 62, 44, CREAM, 4)}<path d="M18 11l11 20H7Z" fill="${RED}"/>${line("M38 17h14M38 28h14", BROWN, 4)}`;
    const start = (i) => 300 + i * 420;
    const back = (i) => (i === 3 ? 5300 : start(i) + 1300);
    const cell = (i) => [412 + (i % 2) * 70, 292 - Math.floor(i / 2) * 52];
    const place = [0, 1, 2, 4, 5, 3];
    return svg(
      400,
      `${line("M0 372H560", BROWN, 5)}
      ${line("M24 340H172M40 340v30M156 340v30", CREAM, 6)}${line("M400 340H548M416 340v30M532 340v30", CREAM, 6)}
      ${[0, 1, 2, 3, 4, 5]
        .map((i) => {
          const from = move(30 + (i % 2) * 70, 188 + Math.floor(i / 2) * 50);
          return a(
            { o: [1, 0, 0], t: [from, move(255, 262), move(255, 262)], d: [0, start(i), 0], ms: 700 },
            slip,
          );
        })
        .join("")}
      ${line("M236 340H328M248 340v30M316 340v30", CREAM, 5)}${engine(236, 244)}
      ${k({ o: [0, 0, 0], k: ["none", "slow-slip", "none"] }, at(251, 196, slip))}
      ${place
        .map((i, slot) => {
          const [x, y] = cell(slot);
          return a(
            { o: [0, 1, 1], t: [move(262, 270), move(x, y), move(x, y)], d: [0, back(i), 0], ms: 620, ease: "pop" },
            `${box(0, 0, 62, 44, CREAM, 4)}${pen(tickPath(19, 23, 0.8), DONE, 5, { d: [0, back(i) + 420, 0], ms: 260 })}${line("M38 17h14M38 28h14", BROWN, 4)}`,
          );
        })
        .join("")}
      ${arrive([0, 0, 1], [0, 0, 400], `${dot(282, 44, 5, BROWN)}${ambient("hang", `${line("M282 46L236 78M282 46l46 32", BROWN, 4)}${box(226, 76, 112, 118, CREAM, 6)}<path d="M226 82a6 6 0 0 1 6-6h100a6 6 0 0 1 6 6v24H226Z" fill="${RUST}"/>${say(282, 148, "9", 44, INK, 'text-anchor="middle"')}${say(282, 178, "December", 18, INK, 'text-anchor="middle"')}`)}`)}`,
    );
  },

  // Three nights go by; the list fills and the chairs stay empty
  roadmap: (id) => {
    const days = ["Sun", "Mon", "Tue", "Wed"];
    return svg(
      400,
      `<clipPath id="${id}"><rect x="34" y="40" width="196" height="146" rx="4"/></clipPath>
      ${a({ o: [0, 0, 1], ms: 1600 }, `${box(0, 0, 560, 400, WARM, 0)}<path d="M34 186H230L380 372H184Z" fill="${DAWN}" opacity=".12"/>`)}
      <g clip-path="url(#${id})">${box(34, 40, 196, 146, DAWN, 0)}
      ${a({ o: [1, 0, 0], ms: 900 }, `${box(34, 40, 196, 146, DUSK, 0)}${dot(92, 172, 24, AMBER)}`)}
      ${k({ o: [0, 1, 0], k: ["none", "nights", "last-night"] }, `${box(34, 40, 196, 146, NIGHT, 0)}${stars([[58, 66], [98, 98], [150, 60], [118, 156], [206, 140]])}${moon(196, 96)}`)}
      ${a({ o: [0, 0, 1], t: [move(0, 80), move(0, 80), move(0)], ms: 1500 }, `${dot(182, 104, 24, "#fff6e6")}${ambient("breathe", line("M182 68v-10M208 78l7-7M156 78l-7-7M218 104h10M146 104h-10", "#fff6e6", 4))}`)}</g>
      <rect x="34" y="40" width="196" height="146" rx="4" ${edge()}/>${line("M132 40V186", CREAM, 4)}
      ${days.map((day, i) => say(52 + i * 53, 220, day, 20, MUTED, 'text-anchor="middle"')).join("")}
      ${a({ t: [move(0), move(140), move(159)], ms: 6600, ease: "walk" }, line("M36 232h32", AMBER, 5))}
      ${box(276, 40, 252, 162, PANEL, 8, edge(CREAM, 4))}
      ${Array.from({ length: 15 }, (_, i) => {
        const [x, y] = [292 + (i % 5) * 45, 56 + Math.floor(i / 5) * 45];
        const last = i === 14;
        const on = [0, last ? 0 : 1, 1];
        const d = [0, last ? 0 : 200 + i * 450, last ? 900 : 0];
        return `${box(x, y, 38, 38, ROOM, 4, edge(BROWN, 3))}${arrive(on, d, box(x, y, 38, 38, AMBER, 4), 300)}${pen(tickPath(x + 19, y + 19, 0.8), INK, 5, { on, d: d.map((n) => n + 120), ms: 220 })}`;
      }).join("")}
      ${line("M0 372H560", BROWN, 5)}
      ${[0, 1, 2, 3].map((i) => `${box(118 + i * 88, 262, 60, 66, BROWN, 18)}${line(`M${148 + i * 88} 330v38`, BROWN, 6)}`).join("")}
      ${line("M84 322H476M112 322v48M448 322v48", CREAM, 7)}`,
    );
  },

  // An empty box on a buyer's form, and a record that can go in it
  buyer: () =>
    svg(
      400,
      `${line("M0 372H560", BROWN, 5)}
      ${box(28, 36, 292, 300, CREAM, 8)}${line("M52 64h96", "#cdbfae", 7)}
      ${say(52, 112, "How quickly do you patch?", 21, INK)}
      ${box(50, 134, 248, 176, "#fffaf0", 6, edge("#9b8874", 3))}
      ${a({ o: [1, 0.5, 0], ms: 300 }, say(174, 244, "?", 64, RUST, 'text-anchor="middle"'))}
      ${a({ o: [0, 0, 1], d: [0, 0, 300], ms: 400 }, say(68, 170, "2 December 2026", 20, INK))}
      ${["Asked", "Changed", "Tests ran"].map((words, i) => `${a({ o: [0, 0, 1], d: [0, 0, 900 + i * 750], ms: 300 }, say(100, 210 + i * 36, words, 20, INK))}${pen(tickPath(78, 203 + i * 36, 0.8), DONE, 5, { on: [0, 0, 1], d: [0, 0, 1050 + i * 750], ms: 260 })}`).join("")}
      ${a({ o: [0, 0, 1], d: [0, 0, 2900], ms: 200 }, caret(196, 262, DONE))}
      ${dot(444, 118, 66, PANEL, edge(CREAM, 5))}
      ${pen("M444 86A32 32 0 0 1 462.4 91.8", AMBER, 64, { d: [0, 500, 0], ms: 3000 }).replace("<path ", '<path stroke-linecap="butt" ')}
      ${line("M444 62v8M500 118h-8M444 174v-8M388 118h8", CREAM, 4)}
      <g transform="translate(444 118)">${a({ t: ["rotate(0deg)", "rotate(35deg)", "rotate(35deg)"], d: [0, 500, 0], ms: 3000, ease: "even" }, line("M0 0V-46", CREAM, 5))}</g>${dot(444, 118, 6, CREAM)}
      ${line("M342 342H546M356 342v28M532 342v28", CREAM, 5)}${engine(348, 246)}
      ${a({ o: [0, 1, 1], t: [move(-60), move(0), move(0)], d: [0, 3300, 0], ms: 500, ease: "pop" }, at(452, 284, `${box(0, 0, 88, 54, CREAM, 5)}${line("M36 18h38M36 34h28", BROWN, 5)}<path d="M18 40V18M10 26l8-9 8 9" stroke="${DONE}" stroke-width="5"/>`))}`,
    ),

  // Thirty-one warnings; two of them are put in front of a person
  flaw: () => {
    const kept = [12, 21];
    const spot = (i) => [58 + (i % 8) * 36, 92 + Math.floor(i / 8) * 46];
    let turn = 0;
    return svg(
      400,
      `${line("M0 372H560", BROWN, 5)}${box(26, 58, 316, 206, PANEL, 10)}
      ${Array.from({ length: 31 }, (_, i) => {
        if (kept.includes(i)) return "";
        const [x, y] = spot(i);
        const d = [0, 400 + turn++ * 150, 0];
        return `${a({ o: [1, 0, 0], d, ms: 200 }, dot(x, y, 10, RED))}${ticked(x, y, AMBER, 0.85, 5, [0, 1, 1], d)}`;
      }).join("")}
      ${line("M126 338H244M140 338v32M230 338v32", CREAM, 5)}<g transform="translate(149 272) scale(.72)">${engine(0, 0)}</g>
      ${arrive([0, 0, 1], [0, 0, 300], `${box(366, 58, 168, 112, CREAM, 8)}<path d="M438 168l12 16 12-16Z" fill="${CREAM}"/>${line("M414 92h96M414 134h76", BROWN, 6)}`)}
      ${kept
        .map((i, n) => {
          const [x, y] = spot(i);
          return a({ t: [move(x, y), move(x, y), move(392, 92 + n * 42)], d: [0, 0, 700 + n * 250], ms: 800 }, `${a({ o: [1, 1, 0], d: [0, 0, 700] }, dot(0, 0, 10, RED))}${a({ o: [0, 0, 1], d: [0, 0, 500] }, ambient("breathe", dot(0, 0, 11, RUST)))}`);
        })
        .join("")}
      ${a({ t: [move(610, 370), move(610, 370), move(450, 370)], d: [0, 0, 100], ms: 1100, ease: "walk" }, walking({ steps: [0, 0, 4], d: [0, 0, 100], ms: [0, 0, 1100] }, person()))}`,
    );
  },

  // The same engine at two gates: one opens on passed tests, one for a person
  control: () => {
    // A finished change rides to its gate, and through it when the gate is open
    const lane = (y, through, d) =>
      `${line(`M126 ${y}H548`, CREAM, 6)}${a({ t: through, d, ms: 1000 }, a({ o: [0, 1, 1], t: [move(140, y), move(270, y), move(270, y)], d: [0, 600, 0], ms: 900 }, change(0, -42, 0.52)))}`;
    const gate = (y, turns, d) =>
      `${line(`M352 ${y - 4}v-60`, CREAM, 8)}<g transform="translate(352 ${y - 58})">${a({ t: turns, d, ms: 600 }, `${box(-10, -7, 104, 14, AMBER, 3)}${line("M18-7l-8 14M42-7l-8 14M66-7l-8 14M88-7l-8 14", INK, 5)}`)}</g>`;
    const tested = (y) =>
      `${box(276, y - 112, 48, 40, PANEL, 8, edge(CREAM, 4))}${ticked(300, y - 92, AMBER, 0.9, 5, [0, 1, 1], [0, 1900, 0])}`;
    const up = "rotate(-72deg)";
    return svg(
      400,
      `${lane(176, ["none", "none", move(142)], [0, 0, 1900])}
      ${lane(362, ["none", move(180), move(180)], [0, 3400, 0])}
      ${line("M78 216V176H130M78 300V362H130", CREAM, 6)}${engine(32, 214)}
      ${ambient("breathe", tested(176))}${tested(362)}
      ${gate(176, ["none", "none", up], [0, 0, 1200])}
      ${gate(362, ["none", up, up], [0, 2700, 0])}
      ${a({ t: [move(620, 173), move(620, 173), move(508, 173)], d: [0, 0, 100], ms: 850, ease: "walk" }, walking({ steps: [0, 0, 3], d: [0, 0, 100], ms: [0, 0, 850] }, `<g transform="scale(.86)">${person()}${pen("M-22-72l-34-34", RUST, 14, { on: [0, 0, 1], d: [0, 0, 950], ms: 250 })}</g>`))}`,
    );
  },
};

// The cup from the first story, on its own
export const cup = () =>
  `<span class="cup"><svg viewBox="0 0 52 72" width="52" height="72" fill="none" stroke-linecap="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${(mugShape(5, 36) + steam(5, 36, BROWN)).replaceAll(CREAM, INK)}</svg></span>`;

let count = 0;
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Someone answers at last: the message above the closing headline
export const typing = () => `<span class="typing-reply" aria-hidden="true"><i></i><i></i><i></i></span>`;

export function story({ scene, beats, caption }) {
  if (!scenes[scene]) throw new Error(`no scene called "${scene}"`);
  if (beats?.length !== 3) throw new Error(`the scene "${scene}" needs three beats`);
  const frames = beats
    .map((beat, i) => {
      const drawing = scenes[scene](`clip-${scene}-${++count}`).replace("<svg ", `<svg data-beat="${i + 1}" `);
      return `<li>${drawing.replace(/\n\s*/g, "")}<p>${escape(beat)}</p></li>`;
    })
    .join("\n  ");
  return `<figure class="story" data-lengths="${(LENGTHS[scene] ?? LENGTH).join(" ")}">
  <ol class="frames">
  ${frames}
  </ol>
  <div class="story-end">${caption ? `<figcaption>${escape(caption)}</figcaption>` : ""}<button type="button" class="again">Play again</button><button type="button" class="toggle">Pause</button></div>
</figure>`;
}
