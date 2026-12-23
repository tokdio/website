// Renders concerns.json into index.html through index.template.html.
//   node software-founders/build.mjs [data.json] [output.html]
// A new problem is one entry in concerns.json. Its status decides what is said:
//   proven    done on a real product; needs a figure and a result
//   unproven  built and tested only; carries a line that says so, never a result
//   idea      never rendered
// Up to FULL_UP_TO problems, every one is told in full. Beyond that, the ones
// marked "featured" stay in full and the rest become an index by theme, one line
// each. The gap keeps the index from ever appearing with only a few lines in it.
// The data file is served with the site: keep private links out of it.
import { readFileSync, writeFileSync } from "node:fs";

const here = new URL("./", import.meta.url);
const [data = new URL("concerns.json", here), out = new URL("index.html", here)] =
  process.argv.slice(2);
const FULL_UP_TO = 8;
const MOST_FEATURED = 3;
const UNPROVEN = "Built and tested. Not yet trusted with a real product, so we make no claims.";

const { themes, concerns } = JSON.parse(readFileSync(data, "utf8"));
const text = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/(\d) (min)/g, "$1&nbsp;$2");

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

const story = (c, pad) =>
  [
    "<div>",
    ...c.detail.map((p) => `  <p>${text(p)}</p>`),
    ...(c.post
      ? [`  <p class="more"><a href="../blog/${c.post}/">${text(c.link)}</a></p>`]
      : []),
    "</div>",
    '<div class="result">',
    ...(c.status === "proven"
      ? [`  <p class="figure">${text(c.figure)}</p>`, `  <p>${text(c.result)}</p>`]
      : [`  <p>${UNPROVEN}</p>`]),
    "</div>",
  ]
    .map((line) => pad + line)
    .join("\n");

const full = (c) => `
        <article class="featured" id="${c.id}">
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
  (rest.length ? `\n        <h2 class="also">Also overheard</h2>${index}` : "");

const template = readFileSync(new URL("index.template.html", here), "utf8");
if (!template.includes("<!-- concerns -->")) throw new Error("the template has no concerns mark");
writeFileSync(out, template.replace("<!-- concerns -->", () => html.trim()));
console.log(`${featured.length} in full, ${rest.length} in the index, ${concerns.length - live.length} held back`);
