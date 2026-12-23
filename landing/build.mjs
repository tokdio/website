// Renders the landing pages: each <page>/page.json, through page.template.html,
// into <page>/index.html. The picture beside the headline is the story named under
// "opening". Run site/build.mjs instead: it does this and then
// puts the shared header and footer in.
//   node landing/build.mjs                         every page
//   node landing/build.mjs page.json output.html   one page from other data
// A new problem is one entry under "concerns". Its status decides what is said:
//   proven    done on a real product; needs a figure and a result
//   unproven  built and tested only; carries a line that says so, never a result
//   idea      never rendered
// "scene" names a story in stories.mjs, and "beats" are the three lines under it.
// Up to FULL_UP_TO problems, every one is told in full. Beyond that, the ones
// marked "featured" stay in full and the rest become an index by theme, one line
// each. The gap keeps the index from ever appearing with only a few lines in it.
// The data files are served with the site: keep private links out of them.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { cup, story as drawing, typing } from "./stories.mjs";

const PAGES = ["software-founders", "solo-developers"];
const FULL_UP_TO = 8;
const MOST_FEATURED = 3;
const UNPROVEN = "Built and tested. Not yet trusted with a real product, so we make no claims.";
const root = new URL("../", import.meta.url);
const template = readFileSync(new URL("landing/page.template.html", root), "utf8");

const text = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/(\d) (min)/g, "$1&nbsp;$2");

function render(path, data, out) {
  const page = JSON.parse(readFileSync(data, "utf8"));
  const { themes, concerns } = page;

  const ids = new Set();
  for (const c of concerns) {
    const fail = (why) => {
      throw new Error(`concern "${c.id}": ${why}`);
    };
    if (!/^[a-z][a-z0-9-]*$/.test(c.id ?? "")) fail("needs a lowercase id");
    if (ids.has(c.id)) fail("the id is used twice");
    ids.add(c.id);
    if (!["proven", "unproven", "idea"].includes(c.status)) fail("unknown status");
    if (!themes.includes(c.theme)) fail("unknown theme");
    if (!c.line) fail("needs a line");
    if (c.status === "idea") continue;
    if (!c.detail?.length) fail("needs detail");
    if (c.status === "proven" && !(c.figure && c.result)) fail("proven needs a figure and a result");
    if (c.status === "unproven" && (c.figure || c.result)) fail("unproven may not show a result");
    if (c.post && !c.link) fail("a post needs link text");
  }

  // The large figure settles when its story ends; "count" is where it counts from and to
  const figure = (c) => {
    if (c.count && !c.figure.endsWith(String(c.count[1]))) throw new Error(`concern "${c.id}": count must end at the figure`);
    return `  <p class="figure"${c.count ? ` data-count="${c.count.join(" ")}"` : ""}>${text(c.figure)}</p>`;
  };

  const story = (c, pad) =>
    [
      "<div>",
      ...c.detail.map((p) => `  <p>${text(p)}</p>`),
      ...(c.post
        ? [`  <p class="more"><a href="../blog/${c.post}/">${text(c.link)}</a></p>`]
        : []),
      "</div>",
      '<div class="result">',
      ...(c.scene ? [drawing(c)] : []),
      ...(c.status === "proven"
        ? [figure(c), `  <p>${text(c.result)}</p>`]
        : [`  <p>${UNPROVEN}</p>`]),
      "</div>",
    ]
      .map((line) => pad + line)
      .join("\n");

  const full = (c) => `
          <article class="featured${c.scene ? " drawn" : ""}" id="${c.id}">
            <h3>${text(c.line)}</h3>
  ${story(c, "          ")}
          </article>`;

  const row = (c) => `
              <details class="concern" id="${c.id}">
                <summary><h4>${text(c.line)}</h4></summary>
                <div class="detail">
  ${story(c, "                ")}
                </div>
              </details>`;

  const live = concerns.filter((c) => c.status !== "idea");
  const short = live.length <= FULL_UP_TO;
  const featured = short ? live : live.filter((c) => c.featured);
  const rest = live.filter((c) => !featured.includes(c));
  if (!short && (featured.length === 0 || featured.length > MOST_FEATURED)) {
    throw new Error(`mark 1 to ${MOST_FEATURED} concerns "featured"; ${featured.length} are`);
  }

  const index = themes
    .map((theme) => [theme, rest.filter((c) => c.theme === theme)])
    .filter(([, list]) => list.length)
    .map(
      ([theme, list]) => `
          <section class="theme">
            <h3>${text(theme)}</h3>
            <div>${list.map(row).join("")}
            </div>
          </section>`,
    )
    .join("");
  const html =
    featured.map(full).join("") +
    (rest.length ? `\n        <h2 class="also">${text(page.also)}</h2>${index}` : "");


  const { invitation, needs } = page;
  const closing = [
    ...invitation.map((p) => `<p class="lede">${text(p)}</p>`),
    ...(needs
      ? [
          `<h3>${text(needs.heading)}</h3>`,
          `<ul>${needs.items.map((item) => `<li>${text(item)}</li>`).join("")}</ul>`,
          `<p>${text(needs.note)}</p>`,
        ]
      : []),
    ...(page.cup ? [`<p class="coffee">${cup()}${text(page.cup)}</p>`] : []),
  ].join("\n            ");
  const marks = {
    "<!-- opening -->": drawing(page.opening),
    "<!-- concerns -->": html.trim(),
    "<!-- closing -->": closing,
    // "asked" is the last message of the opening; the closing headline answers it
    "<!-- question -->": page.asked
      ? `<p class="asked"><span>${text(page.asked.when)}</span> ${text(page.asked.message)}</p>
            <h2 class="reply" id="closing-title">${typing()}<span>${text(page.closing)}</span></h2>`
      : `<h2 id="closing-title">${text(page.closing)}</h2>`,
  };
  const words = { ...page, path };
  const result = template
    .replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (typeof words[key] !== "string") throw new Error(`${path}: "${key}" is missing`);
      return text(words[key]);
    })
    .replace(/<!-- (opening|concerns|closing|question) -->/g, (mark) => marks[mark]);
  writeFileSync(out, result);
  const held = concerns.length - live.length;
  console.log(`${path}: ${featured.length} in full, ${rest.length} in the index, ${held} held back`);
}

const [data, out] = process.argv.slice(2);
if (data) {
  const path = process.env.PAGE ?? PAGES[0];
  render(path, pathToFileURL(data), pathToFileURL(out));
} else {
  for (const path of PAGES) {
    render(path, new URL(`${path}/page.json`, root), new URL(`${path}/index.html`, root));
  }
}
