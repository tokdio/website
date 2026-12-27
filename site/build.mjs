// Builds the whole site. The rendered pages are committed: GitHub Pages serves
// this repository as is.
//   node site/build.mjs           posts, landing pages, then the shared parts
//   node site/build.mjs --check   fails if a page's shared parts are out of date
//
// Every page carries the same header and footer. They are written here, once,
// and put between these marks in each page:
//   <!-- site:header --> … <!-- /site:header -->
//   <!-- site:footer --> … <!-- /site:footer -->
// A hand-written page may also ask for a story from landing/stories.mjs with
//   <!-- site:story {"scene": …, "beats": […], "caption": …} --> … <!-- /site:story -->
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { story } from "../landing/stories.mjs";

const root = new URL("../", import.meta.url);

// The order here is the order everywhere. The button is the consulting one on
// every page, because that is what Tokdio sells; early access is one of the
// links, and the product pages ask for it in their own words further down.
const LINKS = [
  ["", "Home"],
  ["software-founders/", "Software founders"],
  ["solo-developers/", "Solo developers"],
  ["kata/", "Kata"],
  ["sindri/", "Early access"],
  ["blog/", "Blog"],
  ["https://docs.tokdio.com/", "Docs"],
];
// Only in the footer.
const LEGAL = [
  ["terms/", "Terms"],
  ["privacy/", "Privacy"],
];
const BUTTON = ["#mission-brief", "Book a readiness audit"];

// Visits are counted by our own Umami: no cookies, and nobody who asks not to be
// tracked. waitlist.js adds `enquiry_sent` when a form went through, with no answers.
const COUNTER =
  '<script defer src="https://insights.tokdio.com/script.js" data-website-id="256e809e-4571-4da4-8037-a2b5edbd2265" data-domains="tokdio.com,www.tokdio.com" data-do-not-track="true" data-exclude-search="true"></script>';

function shared(page) {
  const up = "../".repeat(page.split("/").length - 1);
  const folder = page.replace(/index\.html$/, "");
  const href = (path) => (path.startsWith("https:") ? path : `${up}${path}` || "./");
  const link = ([path, name]) => {
    const inside = path && folder !== path && folder.startsWith(path);
    const current = folder === path ? ' aria-current="page"' : inside ? ' aria-current="true"' : "";
    // On the Kata pages every link to another site opens in a new tab.
    const away = folder.startsWith("kata/") && path.startsWith("https:") ? ' target="_blank" rel="noopener"' : "";
    return `<li><a href="${href(path)}"${current}${away}>${name}</a></li>`;
  };
  const list = (pad) => LINKS.map((item) => pad + link(item)).join("\n");
  const action = `<a class="button" href="${href(BUTTON[0])}">${BUTTON[1]}</a>`;
  return {
    header: `    <header class="site-header">
      <nav class="wrap" aria-label="Main">
        <a class="mark" href="${href("")}" aria-label="Tokdio home">
          <img src="${up}assets/tokdio-lockup-white.svg" alt="" width="117" height="41" />
        </a>
        <button type="button" class="menu" popovertarget="site-links" aria-label="Menu">
          <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M1 4h18M1 10h18M1 16h18" stroke="currentColor" stroke-width="1.5"/></svg>
        </button>
        <ul class="site-links" id="site-links" popover onclick="this.hidePopover()">
${list("          ")}
        </ul>
        ${action}
      </nav>
    </header>`,
    footer: `    <footer class="site-footer">
      <nav class="wrap" aria-label="Footer">
        <div><strong>tokdio</strong>Humans set direction. Crews keep it moving.</div>
        <ul>
${list("          ")}
${LEGAL.map((item) => "          " + link(item)).join("\n")}
        </ul>
      </nav>
    </footer>
    ${COUNTER}`,
  };
}

// The messages of kata/banner.json, all hidden: the page shows the one whose time it is.
function banner() {
  const { messages } = JSON.parse(readFileSync(new URL("kata/banner.json", root), "utf8"));
  const safe = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  let last = 0;
  return messages
    .map(({ until, text, link, to }) => {
      const time = /T.*(Z|[+-]\d\d:\d\d)$/.test(until) ? Date.parse(until) : NaN;
      if (!(time > last)) throw new Error(`kata/banner.json: ${until} has no time zone or is not after the one before`);
      if (!/^https:\/\//.test(to)) throw new Error(`kata/banner.json: ${to} is not an https address`);
      last = time;
      return `      <p data-until="${until}" hidden>${safe(text).replace(/(\d) /g, "$1&nbsp;")} <a href="${safe(to)}" target="_blank" rel="noopener">${safe(link)}</a></p>`;
    })
    .join("\n");
}

const check = process.argv.includes("--check");
if (!check) {
  execFileSync("sh", [fileURLToPath(new URL("blog/build.sh", root))], { stdio: "inherit" });
  execFileSync(process.execPath, [fileURLToPath(new URL("landing/build.mjs", root))], { stdio: "inherit" });
}

// loading/ is a preview of the loading mark; kata/launch/ only passes visitors on to Product Hunt,
// and two replaced posts pass them on to their new address
const pages = readdirSync(root, { recursive: true })
  .map((path) => path.replaceAll("\\", "/"))
  .filter((path) => /(^|\/)index\.html$/.test(path) && !/^(loading|kata\/launch|blog\/nine-seconds-what-can-your-agent-reach|blog\/the-loudest-complaint-is-not-security|node_modules|\.git)\//.test(path));

const stale = [];
for (const page of pages) {
  const file = new URL(page, root);
  const before = readFileSync(file, "utf8");
  const parts = shared(page);
  let after = before;
  for (const name of ["header", "footer"]) {
    const marks = new RegExp(`(<!-- site:${name} -->)[\\s\\S]*?( *<!-- /site:${name} -->)`);
    if (!marks.test(after)) throw new Error(`${page}: no place for the ${name}`);
    after = after.replace(marks, (_, open, close) => `${open}\n${parts[name]}\n${close}`);
  }
  after = after.replace(
    /(<!-- site:story (\{[\s\S]*?\}) -->)[\s\S]*?( *<!-- \/site:story -->)/g,
    (_, open, data, close) => `${open}\n${story(JSON.parse(data))}\n${close}`,
  );
  after = after.replace(/(<!-- site:banner -->)[\s\S]*?( *<!-- \/site:banner -->)/, (_, open, close) => `${open}\n${banner()}\n${close}`);
  if (after === before) continue;
  stale.push(page);
  if (!check) writeFileSync(file, after);
}
if (check && stale.length) {
  console.error(`out of date, run node site/build.mjs:\n${stale.join("\n")}`);
  process.exit(1);
}
console.log(`${pages.length} pages share one header and footer`);
