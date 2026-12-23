// The moving drawings. Each story has three beats: the before, the work with
// nobody there, and the result. The same drawing is rendered once per beat, so
// without motion it reads as three stills; story.js plays them as one.
//
// Anything that changes is wrapped in a(states, drawing). A state is a list with
// one value per beat: o opacity, t transform, d delay in ms, p distance along
// `path`. story.css turns those values into the picture for the current beat.
const DARK = "#171411";
const ROOM = "#201c18";
const PANEL = "#2b241e";
const CREAM = "#f6f0e5";
const AMBER = "#ffbb68";
const BROWN = "#6b5747";
const RUST = "#c8693a";
const NIGHT = "#2f2a33";
const DUSK = "#8f4a2a";
const DAWN = "#e6b47c";

const each = (name, values, none) => [0, 1, 2].map((i) => `--${name}${i + 1}:${values?.[i] ?? none}`);
const a = ({ o, t, d, ms, path, p }, inner) => {
  const style = [
    ...each("o", o, 1),
    ...each("t", t, "none"),
    ...each("d", d?.map((n) => `${n}ms`), "0ms"),
    `--ms:${ms ?? 600}ms`,
    ...(path ? [`offset-path:path('${path}')`, "offset-rotate:0deg", ...each("p", p, "0%")] : []),
  ].join(";");
  return `<g class="${path ? "a along" : "a"}" style="${style}">${inner}</g>`;
};
const move = (x, y = 0) => `translate(${x}px,${y}px)`;
const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
const line = (d, stroke = CREAM, width = 4, more = "") =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" ${more}/>`;
const box = (x, y, w, h, fill, r = 6, more = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const edge = (stroke = CREAM, width = 4) => `stroke="${stroke}" stroke-width="${width}"`;
const dot = (x, y, r, fill, more = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const tick = (x, y, stroke = AMBER, s = 1, w = 5) =>
  line(`M${x - 9 * s} ${y}l${6 * s} ${7 * s} ${12 * s}-${14 * s}`, stroke, w);
const cross = (x, y, stroke = RUST, s = 1, w = 5) =>
  line(`M${x - 7 * s} ${y - 7 * s}l${14 * s} ${14 * s}M${x + 7 * s} ${y - 7 * s}l-${14 * s} ${14 * s}`, stroke, w);

// People are a head and a coat: anybody, seen from across the room.
const bust = (x, y) =>
  `${dot(x, y, 20, CREAM)}<path d="M${x - 30} ${y + 86}V${y + 58}a30 30 0 0 1 60 0v28Z" fill="${RUST}"/>`;
const stand = (x, y) => `${line(`M${x - 11} ${y + 84}v46M${x + 11} ${y + 84}v46`, BROWN, 11)}${bust(x, y)}`;
const mug = (x, y) =>
  `<path d="M${x} ${y}h30v20a11 11 0 0 1-11 11h-8a11 11 0 0 1-11-11Z" fill="${CREAM}"/>${line(`M${x + 30} ${y + 6}h4a7 7 0 0 1 0 14h-4`, CREAM, 4)}`;
const steam = (x, y) => line(`M${x + 9} ${y - 8}c-6-7 6-12 0-20M${x + 21} ${y - 8}c-6-7 6-12 0-20`, BROWN, 3.5);
const chair = (x, y) =>
  `<path d="M${x} ${y}a28 28 0 0 1 28 28v70h-56v-70a28 28 0 0 1 28-28Z" fill="${BROWN}"/>${box(x - 40, y + 106, 80, 14, BROWN, 7)}${line(`M${x} ${y + 120}v26M${x - 24} ${y + 158}l24-12 24 12`, BROWN, 7)}`;
const laptop = (x, y, screen) =>
  `${box(x, y, 150, 98, DARK, 8, edge())}<path d="M${x - 18} ${y + 110}l16-12h154l16 12Z" fill="${CREAM}"/>${screen}`;
// A finished change: a page with a tick on it.
const change = (x, y, s = 1) =>
  at(x, y, `<g transform="scale(${s})">${box(0, 0, 118, 72, CREAM, 5)}${line("M46 20h54M46 36h40M46 52h48", BROWN, 5)}${tick(24, 36, "#934019", 1.1, 6)}</g>`);
// The factory: the same small engine wherever it turns up.
const engine = (x, y) =>
  at(x, y, `${box(0, 0, 92, 92, AMBER, 10)}${line("M46 22v48M22 46h48M29 29l34 34M63 29l-34 34", "#251b14", 5)}${dot(46, 46, 9, "#251b14")}`);
const stars = (points) => line(points.map(([x, y]) => `M${x} ${y}h.1`).join(""), CREAM, 4);
const moon = (x, y) => `<path d="M${x} ${y}a26 26 0 1 1-28-36a21 21 0 0 0 28 36Z" fill="${CREAM}"/>`;
const sun = (x, y) =>
  `${dot(x, y, 24, AMBER)}${line(`M${x} ${y - 36}v-10M${x + 26} ${y - 26}l7-7M${x - 26} ${y - 26}l-7-7M${x + 36} ${y}h10M${x - 36} ${y}h-10`, AMBER, 4)}`;

const svg = (h, inner, top = 0) =>
  `<svg viewBox="0 ${top} 560 ${h - top}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect width="560" height="${h}" fill="${ROOM}"/>${inner}</svg>`;

const rows = [268, 287, 306, 325];
const scenes = {
  // The empty chair
  evening: (id) =>
    svg(
      460,
      `<clipPath id="${id}"><rect x="60" y="48" width="190" height="196" rx="4"/></clipPath>
      <g clip-path="url(#${id})">${box(60, 48, 190, 196, NIGHT, 0)}
      ${a({ o: [1, 0, 0], ms: 1400 }, box(60, 48, 190, 196, DUSK, 0))}
      ${a({ o: [0, 0, 1], ms: 1400 }, box(60, 48, 190, 196, DAWN, 0))}
      ${a({ o: [1, 0, 0], t: [move(0), move(0, 70), move(0, 70)], ms: 1400 }, dot(110, 214, 26, AMBER))}
      ${a({ o: [0, 1, 0], t: [move(-40, 60), move(0), move(20, -40)], ms: 1600 }, moon(216, 112) + stars([[84, 78], [122, 104], [100, 176], [188, 170], [226, 200], [132, 214]]))}
      ${a({ o: [0, 0, 1], t: [move(0, 90), move(0, 90), move(0)], ms: 1600 }, dot(204, 120, 28, "#fff6e6"))}</g>
      <rect x="60" y="48" width="190" height="196" rx="4" ${edge()}/>${line("M155 48V244M60 146H250")}
      ${line("M452 356V214l-66-52", CREAM, 6)}<path d="M398 142l-44 36 36 24Z" fill="${BROWN}"/>
      ${a({ o: [1, 0, 0] }, `<path d="M398 142l-44 36 36 24Z" fill="${AMBER}"/><path d="M372 190L236 352H440Z" fill="${AMBER}" opacity=".16"/>`)}
      ${line("M428 356h48", CREAM, 8)}${line("M36 360H524M70 360V446M490 360V446", CREAM, 6)}
      ${laptop(
        252,
        246,
        a(
          { o: [1, 1, 0] },
          rows
            .map(
              (y, i) =>
                line(`M272 ${y}h${[62, 78, 56, 70][i]}`, BROWN, 6) +
                a({ o: [0, 1, 1], d: [0, 900 + i * 900, 0], ms: 250 }, line(`M272 ${y}h${[62, 78, 56, 70][i]}`, AMBER, 6) + tick(374, y, CREAM, 0.6, 3.5)),
            )
            .join(""),
        ) + a({ o: [0, 0, 1], t: [move(0, 12), move(0, 12), move(0)], d: [0, 0, 700] }, change(268, 259)),
      )}
      ${mug(188, 324)}${a({ o: [0, 0, 1], d: [0, 0, 1000] }, steam(188, 324))}
      ${a({ o: [1, 0, 0], t: [move(0), move(-70), move(-70)], ms: 900 }, `${bust(132, 236)}${line("M158 306l34 22", RUST, 14)}`)}
      ${chair(132, 278)}`,
    ),

  // Downstairs builds while upstairs sleeps
  night: (id) =>
    svg(
      400,
      `<clipPath id="${id}"><rect width="560" height="372"/></clipPath><g clip-path="url(#${id})">
      ${box(0, 0, 560, 400, NIGHT, 0)}${a({ o: [0, 0, 1], ms: 1600 }, box(0, 0, 560, 400, DAWN, 0))}
      ${a({ o: [1, 1, 0], ms: 900 }, stars([[40, 60], [110, 34], [200, 26], [370, 36], [450, 24], [524, 90], [30, 180], [534, 200]]))}
      ${a({ o: [1, 1, 0], t: [move(0), move(420, -14), move(470, 60)], ms: 4200 }, moon(76, 104))}
      ${a({ o: [0, 0, 1], t: [move(0, 120), move(0, 120), move(0)], ms: 1600 }, sun(58, 96))}</g>
      ${line("M0 372H560", BROWN, 6)}
      <path d="M84 158L280 44L476 158V370H84Z" fill="${ROOM}" ${edge(CREAM, 6)}/>
      ${a({ o: [1, 0, 0] }, box(88, 235, 384, 132, AMBER, 0, 'opacity=".2"'))}
      ${line("M84 232H476", CREAM, 5)}
      <g transform="translate(0 -28)">${line("M296 252v-52M296 236H444M444 252v-30", BROWN, 7)}${box(304, 214, 40, 18, CREAM, 8)}
      ${a({ o: [0, 1, 0], d: [0, 500, 0] }, `${dot(326, 206, 16, CREAM)}<path d="M340 234v-10a22 22 0 0 1 22-22h58a22 22 0 0 1 22 22v10Z" fill="${RUST}"/>${line("M352 176h14l-14 14h14M380 152h18l-18 18h18", BROWN, 4)}`)}</g>
      ${line("M112 332H268M126 332v36M254 332v36", CREAM, 5)}
      ${box(196, 276, 66, 48, DARK, 6, edge(CREAM, 4))}${a({ o: [1, 1, 0] }, line("M210 292h30M210 306h20", AMBER, 5))}${a({ o: [0, 0, 1], d: [0, 0, 500] }, `${box(204, 283, 50, 34, CREAM, 3)}${tick(229, 300, "#934019", 0.9, 5)}`)}
      ${a({ o: [1, 0, 0], t: [move(0), move(-20), move(-20)] }, at(47, 112, `<g transform="scale(.62)">${bust(166, 232)}${line("M190 300l34 24", RUST, 14)}</g>`))}
      ${a({ o: [0, 0, 1], t: [move(-24), move(-24), move(0)], d: [0, 0, 900] }, at(47, 112, `<g transform="scale(.62)">${bust(166, 232)}${line("M190 304l30-10", RUST, 14)}${mug(218, 268)}${steam(218, 268)}</g>`))}
      ${at(47, 112, `<g transform="scale(.62)">${chair(166, 252)}</g>`)}
      ${[[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]
        .map(([c, r], i) =>
          a(
            { o: i ? [0, 1, 1] : [1, 1, 1], t: i ? [move(0, -16), move(0), move(0)] : null, d: [0, 700 + i * 620, 0], ms: 350 },
            box(302 + c * 46, 336 - r * 32, 42, 28, i % 2 ? "#e0a052" : AMBER, 3),
          ),
        )
        .join("")}
      ${a({ o: [0, 0, 1], d: [0, 0, 500] }, `${dot(369, 286, 18, CREAM)}${tick(369, 286, "#934019", 0.9, 5)}`)}`,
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
    return svg(
      400,
      `${line("M0 372H560", BROWN, 5)}${line("M30 262H232M48 262v108M214 262v108", CREAM, 6)}
      ${line("M396 338H540M414 338v32M522 338v32", CREAM, 6)}
      ${a({ o: [0.22, 0.4, 1], t: [move(0, -22), move(0, -22), move(52, 40)], ms: 1200, d: [0, 0, 300] }, `<path d="M182 134c-20-14-28-30-28-46a38 38 0 0 1 76 0c0 16-8 32-28 46Z" transform="translate(-24 14)" fill="${AMBER}"/>${line("M156 160h24M160 172h16", CREAM, 5)}${line("M168 38v-14M218 58l10-10M118 58l-10-10M232 102h14M104 102H90", AMBER, 4)}`)}
      ${a({ t: [move(0), move(0), move(6)] }, bust(78, 172))}
      ${from
        .map(([x, y], i) => {
          const n = [2, 3, 0, 1][i];
          return a(
            { t: [move(x, y), move(...to[i]), move(...to[i])], d: [0, 500 + n * 950, 0], ms: 1100 },
            `${box(0, 0, 44, 44, PANEL, 5, edge(BROWN, 3))}${kinds[i]}${a({ o: [0, 1, 1], d: [0, 1300 + n * 950, 0], ms: 250 }, `${box(0, 0, 44, 44, PANEL, 5, edge(AMBER, 3))}${tick(22, 22, AMBER, 1, 5)}`)}`,
          );
        })
        .join("")}
      ${line("M262 372v-34h108v34", CREAM, 5)}${at(270, 244, engine(0, 0))}`,
    );
  },

  // Red, green, red; then the cause
  flaky: () => {
    const grid = [];
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 7; c++) if (r !== 2 || c !== 4) grid.push(dot(54 + c * 40, 96 + r * 40, 8, BROWN));
    const runs = (list, y, states) =>
      list
        .map((ok, i) =>
          a(states(i), ok ? tick(414 + i * 32, y, AMBER, 0.8, 5) : cross(414 + i * 32, y, "#ef8a62", 0.8, 5)),
        )
        .join("");
    return svg(
      400,
      `${box(26, 66, 296, 220, PANEL, 10)}${grid.join("")}
      ${a({ o: [1, 1, 0] }, dot(214, 176, 11, "none", `${edge("#ef8a62", 4)} stroke-dasharray="5 6" class="blink"`))}
      ${a({ o: [0, 0, 1], d: [0, 0, 300] }, `${dot(214, 176, 15, AMBER)}${tick(214, 176, "#251b14", 0.7, 4)}`)}
      ${box(382, 66, 150, 158, PANEL, 10)}
      ${a({ o: [1, 1, 0] }, `${dot(457, 134, 42, "#ef8a62")}${cross(457, 134, "#251b14", 2, 9)}`)}
      ${a({ o: [0, 0, 1], d: [0, 0, 700] }, `${dot(457, 134, 42, AMBER)}${tick(457, 134, "#251b14", 2, 9)}`)}
      ${a({ o: [1, 0.45, 0] }, runs([false, true, false, true], 202, (i) => ({ o: [1, 1, 1], d: [i * 400, 0, 0] })))}
      ${runs([true, true, true, true], 202, (i) => ({ o: [0, 0, 1], d: [0, 0, 900 + i * 280], ms: 250 }))}
      ${line("M0 372H560", BROWN, 5)}
      ${line("M452 372v-66h64v66", CREAM, 5)}${dot(484, 294, 14, RUST)}
      ${a({ o: [1, 0, 0], t: [move(0), move(-40), move(-40)] }, `${stand(400, 240)}${line("M424 306l46-14", RUST, 14)}`)}
      ${a({ o: [0, 1, 0], t: [move(-150, 50), move(0), move(0, 30)], d: [0, 500, 0], ms: 2000 }, `${dot(214, 176, 52, ROOM, edge(CREAM, 6))}${line("M252 214l58 58", CREAM, 13)}${line("M178 162c26 0 40 28 72 28", AMBER, 5)}${line("M178 190c26 0 40-28 72-28", "#ef8a62", 5)}${dot(214, 176, 7, CREAM)}`)}`,
    );
  },

  // A list, a week away, a finished list
  break: () => {
    const y = (i) => 84 + i * 40;
    const case_ = (x) => `${box(x, 326, 52, 40, AMBER, 6)}${line(`M${x + 16} 326v-10h20v10`, AMBER, 5)}`;
    return svg(
      400,
      `${line("M0 372H560", BROWN, 5)}${box(30, 48, 196, 176, PANEL, 8, edge(CREAM, 4))}
      ${[0, 1, 2, 3]
        .map(
          (i) =>
            `${dot(58, y(i), 11, ROOM, edge(BROWN, 3))}${line(`M86 ${y(i)}h${[104, 82, 112, 90][i]}`, BROWN, 7)}${a({ o: [0, i < 3 ? 1 : 0, 1], d: [0, 1100 + i * 1150, i === 3 ? 200 : 0], ms: 300 }, `${dot(58, y(i), 11, AMBER)}${tick(58, y(i), "#251b14", 0.6, 4)}${line(`M86 ${y(i)}h${[104, 82, 112, 90][i]}`, AMBER, 7)}`)}`,
        )
        .join("")}
      ${a({ o: [0.35, 1, 0.35], ms: 900 }, `${box(262, 48, 272, 318, "#dcbf97", 10)}${box(262, 48, 272, 178, "#f0d9b4", 10)}${dot(480, 104, 26, AMBER)}${line("M262 222c22-14 46-14 68 0s46 14 68 0 46-14 68 0 46 14 68 0", "#7f8f96", 9)}${line("M414 340L382 152", BROWN, 7)}<path d="M296 178a88 88 0 0 1 172-30Z" fill="${RUST}"/>`)}
      ${a({ o: [0, 1, 0], d: [0, 500, 0] }, `${bust(340, 240)}${line("M316 326h74", BROWN, 9)}${mug(424, 304)}`)}
      ${a({ o: [1, 0, 0], t: [move(0), move(60), move(60)] }, `${at(0, -2, stand(118, 240))}${case_(152)}`)}
      ${a({ o: [0, 0, 1], t: [move(50), move(50), move(0)], d: [0, 0, 700] }, `${at(0, -2, stand(118, 240))}${line("M140 300l26-34", RUST, 14)}${case_(26)}`)}`,
    );
  },

  // The meeting takes you; the error does not wait for you to come back
  meetings: () =>
    svg(
      400,
      `${line("M0 372H560", BROWN, 5)}${line("M20 306H216M36 306v64M200 306v64", CREAM, 6)}
      ${dot(118, 92, 40, PANEL, edge(CREAM, 4))}${line("M118 92v-20", CREAM, 5)}
      <g transform="translate(118 92)">${a({ t: ["rotate(0deg)", "rotate(300deg)", "rotate(330deg)"], ms: 4200 }, line("M0 0V-30", AMBER, 4))}</g>
      ${laptop(
        44,
        196,
        `${a({ o: [1, 0, 0], ms: 300 }, `<path d="M119 216l28 50H91Z" fill="#ef8a62"/>${line("M119 234v14M119 257h.1", "#251b14", 5)}`)}
        ${a({ o: [0, 1, 0] }, [218, 236, 254, 272].map((yy, i) => a({ o: [0, 1, 1], d: [0, 800 + i * 800, 0], ms: 250 }, line(`M64 ${yy}h${[70, 96, 58, 84][i]}`, AMBER, 6))).join(""))}
        ${a({ o: [0, 0, 1], d: [0, 0, 500] }, change(60, 209))}`,
      )}
      <path d="M300 370V72h236v298" fill="${PANEL}" ${edge(CREAM, 6)}/>
      ${box(378, 104, 138, 120, ROOM, 4, edge(CREAM, 4))}
      ${a({ o: [0.5, 1, 0.5] }, `${dot(478, 172, 17, BROWN)}<path d="M452 222v-6a26 26 0 0 1 52 0v6Z" fill="${BROWN}"/>`)}
      ${a({ o: [0, 1, 0], d: [0, 700, 0] }, `${dot(420, 172, 17, CREAM)}<path d="M394 222v-6a26 26 0 0 1 52 0v6Z" fill="${RUST}"/>`)}
      ${[0, 1, 2].map((i) => a({ o: [0, 1, 0], d: [0, 1300 + i * 900, 0], ms: 250 }, `${box(388 + i * 40, 44 - (i % 2) * 12, 34, 24, CREAM, 8)}${line(`M${397 + i * 40} ${56 - (i % 2) * 12}h16`, BROWN, 4)}`)).join("")}
      ${box(312, 214, 52, 154, DARK, 3)}${a({ o: [0, 1, 0], ms: 400 }, `${box(312, 214, 52, 154, BROWN, 3)}${dot(354, 294, 4, CREAM)}`)}
      ${a({ o: [1, 0, 1], t: [move(0), move(74), move(-8)], d: [0, 0, 300], ms: 800 }, stand(258, 238))}`,
    ),

  // From minding a script to writing down where it must stop
  loops: () => {
    const track = "M210 96H416a76 76 0 0 1 0 152H210a76 76 0 0 1 0-152Z";
    return svg(
      400,
      `${line("M0 372H560", BROWN, 5)}
      ${a({ o: [1, 0, 0] }, `${dot(330, 212, 62, PANEL, `${edge(BROWN, 18)} stroke-dasharray="20 19"`)}${dot(330, 212, 46, PANEL)}${cross(330, 212, "#ef8a62", 2, 9)}${line("M406 128l18-18M424 168h24M380 104l4-26", "#ef8a62", 6)}${line("M190 262l66-34", CREAM, 9)}${dot(262, 224, 13, "none", `${edge(CREAM, 7)} stroke-dasharray="54 28"`)}`)}
      ${a({ o: [0, 1, 1] }, line(track, BROWN, 6))}
      ${a({ o: [0, 1, 1], d: [0, 500, 0] }, `${dot(210, 96, 27, PANEL, edge(AMBER, 4))}<path d="M202 83l22 13-22 13Z" fill="${AMBER}"/>`)}
      ${a({ o: [0, 1, 1], d: [0, 1500, 0] }, `${box(296, 66, 56, 60, PANEL, 6, edge(CREAM, 4))}${line("M310 84h28M310 96h28M310 108h18", CREAM, 4)}`)}
      ${a({ o: [0, 1, 1], d: [0, 2500, 0] }, `${line("M462 248v-52M522 248v-52", CREAM, 6)}${box(452, 176, 80, 22, AMBER, 3)}${line("M470 196l12-18M492 196l12-18M514 196l12-18", "#251b14", 5)}`)}
      ${a({ o: [0, 0, 1], path: track, p: ["0%", "0%", "32%"], d: [0, 0, 200], ms: 2200 }, dot(0, 0, 15, RUST, edge(CREAM, 4)))}
      ${a({ o: [0, 0, 1], d: [0, 0, 2300], ms: 300 }, `${box(156, 268, 104, 48, CREAM, 8)}<path d="M158 282l-14 10 14 10Z" fill="${CREAM}"/>${line("M176 292h26", BROWN, 6)}${tick(232, 292, "#934019", 1, 6)}`)}
      ${a({ t: [move(0), move(-60), move(-60)] }, stand(158, 240))}
      ${a({ o: [0, 1, 0] }, `${box(130, 276, 60, 74, CREAM, 4)}${line("M142 294h34M142 310h26M142 326h30", BROWN, 5)}`)}`,
    );
  },

  // One job, from your sentence to your decision
  job: () =>
    svg(
      400,
      `${line("M0 372H560", BROWN, 5)}${line("M178 330H424M196 330v40M406 330v40", CREAM, 6)}
      ${at(196, 232, engine(0, 0))}
      ${line("M330 326V214a34 34 0 0 1 68 0V326", CREAM, 8)}
      ${box(312, 128, 104, 42, PANEL, 8, edge(CREAM, 4))}
      ${a({ o: [0, 1, 0.5], d: [0, 2300, 0], ms: 250 }, cross(342, 149, "#ef8a62", 1, 6))}
      ${a({ o: [0, 1, 1], d: [0, 4100, 0], ms: 250 }, tick(386, 149, AMBER, 1.1, 6))}
      ${a({ o: [1, 0, 0], t: [move(0), move(112, 44), move(112, 44)], ms: 900 }, `${box(112, 196, 62, 78, CREAM, 4)}${line("M124 216h36M124 234h28M124 252h34", BROWN, 5)}`)}
      ${a({ o: [0, 1, 0], t: [move(0), move(92), move(92)], d: [0, 1300, 0], ms: 900 }, change(222, 286, 0.5))}
      ${a({ o: [0, 0, 1], t: [move(-90), move(-90), move(0)], ms: 900 }, `${line("M434 306H552M446 306v64M540 306v64", CREAM, 5)}${change(442, 238, 0.82)}`)}
      ${a({ o: [1, 0, 0] }, `${stand(62, 240)}${line("M86 304l34-22", RUST, 14)}`)}
      ${a({ o: [0, 0, 1], d: [0, 0, 700] }, `${dot(492, 176, 20, CREAM)}<path d="M462 234a30 30 0 0 1 60 0Z" fill="${RUST}"/>${box(438, 84, 104, 46, CREAM, 8)}<path d="M484 128l10 14 10-14Z" fill="${CREAM}"/>${line("M458 107h22", BROWN, 6)}${tick(514, 107, "#934019", 1, 6)}`)}`,
      64,
    ),
};

let count = 0;
const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function story({ scene, beats, caption }) {
  if (!scenes[scene]) throw new Error(`no scene called "${scene}"`);
  if (beats?.length !== 3) throw new Error(`the scene "${scene}" needs three beats`);
  const frames = beats
    .map((beat, i) => {
      const drawing = scenes[scene](`clip-${scene}-${++count}`).replace("<svg ", `<svg data-beat="${i + 1}" `);
      return `<li>${drawing.replace(/\n\s*/g, "")}<p>${escape(beat)}</p></li>`;
    })
    .join("\n  ");
  return `<figure class="story">
  <ol class="frames">
  ${frames}
  </ol>
  <div class="story-end">${caption ? `<figcaption>${escape(caption)}</figcaption>` : ""}<button type="button">Pause</button></div>
</figure>`;
}
