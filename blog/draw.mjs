#!/usr/bin/env node
// Draws the loops and charts in the posts and writes them into blog/src/*.md
// between `<!-- drawing: name -->` and `<!-- /drawing -->`. Run it, then
// blog/build.sh. Each drawing has a wide and a phone version; blog.css shows
// one of them.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const src = join(dirname(fileURLToPath(import.meta.url)), "src");
const C = { ink: "#171411", line: "#57504a", muted: "#b5aea8", strong: "#ffffff", accent: "#ffbb68", paper: "#f6f0e5" };
const WHO = {
  sindri: { fill: C.accent, ink: C.ink, stroke: C.accent, name: "The factory" },
  you: { fill: C.paper, ink: "#251b14", stroke: C.paper, name: "You" },
  tests: { fill: "none", ink: C.strong, stroke: C.strong, name: "Your own tests" },
  live: { fill: "none", ink: C.muted, stroke: C.line, name: "Your release process" },
  kata: { fill: "none", ink: C.accent, stroke: C.accent, name: "Kata" },
  maker: { fill: C.accent, ink: C.ink, stroke: C.accent, name: "Whoever writes the code" },
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const t = (x, y, s, { size = 17, weight = 400, fill = C.strong, anchor = "start" } = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const wrap = (s, max) => s.split(" ").reduce((l, w) => { const n = l.at(-1) ? `${l.at(-1)} ${w}` : w; if (n.length <= max || !l.at(-1)) l[l.length - 1] = n; else l.push(w); return l; }, [""]);
const svg = (cls, w, h, label, body) => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label).replace(/"/g, "&quot;")}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

const node = (x, y, w, h, [who, label], n, size, max) => {
  const k = WHO[who], lines = wrap(label, max), y0 = y + h / 2 - ((lines.length - 1) * size * 1.2) / 2 + size * 0.34;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${k.fill}" stroke="${k.stroke}" stroke-width="1.5"/>` +
    t(x + 14, y + h / 2 + 5, n, { size: size - 2, weight: 600, fill: k.ink }) + lines.map((l, i) => t(x + 36, y0 + i * size * 1.2, l, { size, weight: 600, fill: k.ink })).join("");
};
const arrow = (x1, y1, x2, y2, dash = "") => {
  const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), p = (f, g) => `${(x2 - f * c - g * s).toFixed(1)} ${(y2 - f * s + g * c).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${p(8, 0)}" stroke="${C.muted}" stroke-width="2" fill="none"${dash}/><path d="M${p(9, 5)}L${x2} ${y2}L${p(9, -5)}Z" fill="${C.muted}"/>`;
};
const legend = (steps, x0, y0, max) => { let x = x0, y = y0, o = ""; for (const who of [...new Set(steps.map((s) => s[0]))]) { const w = WHO[who].name.length * 8 + 40; if (x + w > max) { x = x0; y += 26; } o += `<rect x="${x}" y="${y - 12}" width="15" height="15" rx="4" fill="${WHO[who].fill}" stroke="${WHO[who].stroke}" stroke-width="1.5"/>` + t(x + 23, y, WHO[who].name, { size: 15, fill: C.muted }); x += w; } return [o, y]; };

function loop(steps, label, ring = false) {
  const W = 200, H = 84, col = [6, 260, 514], row = (r) => 6 + r * (H + 46);
  const at = ring ? [[0, 0], [0, 1], [1, 1], [2, 1], [2, 0], [1, 0]] : steps.map((_, i) => { const r = Math.floor(i / 3), c = i % 3; return [r % 2 ? 2 - c : c, r]; });
  const link = (a, b) => a[1] === b[1] ? (a[0] < b[0] ? arrow(col[a[0]] + W, row(a[1]) + H / 2, col[b[0]], row(a[1]) + H / 2) : arrow(col[a[0]], row(a[1]) + H / 2, col[b[0]] + W, row(a[1]) + H / 2)) : (a[1] < b[1] ? arrow(col[a[0]] + W / 2, row(a[1]) + H, col[a[0]] + W / 2, row(b[1])) : arrow(col[a[0]] + W / 2, row(a[1]), col[a[0]] + W / 2, row(b[1]) + H));
  let d = steps.map((s, i) => node(col[at[i][0]], row(at[i][1]), W, H, s, i + 1, 16, 19)).join("");
  for (let i = 1; i < steps.length; i++) d += link(at[i - 1], at[i]);
  if (ring) d += link(at[5], at[2]);
  const bottom = row(Math.max(...at.map((a) => a[1]))) + H, [l1, y1] = legend(steps, 6, bottom + 38, 714);
  const h = 62, step = h + 28, pw = ring ? 292 : 328;
  let m = steps.map((s, i) => node(6, 4 + i * step, pw, h, s, i + 1, 17, ring ? 27 : 31)).join("");
  for (let i = 1; i < steps.length; i++) m += arrow(6 + pw / 2, 4 + i * step - 28, 6 + pw / 2, 4 + i * step);
  if (ring) { const y6 = 4 + 5 * step + h / 2, y3 = 4 + 2 * step + h / 2; m += `<path d="M298 ${y6}H324V${y3}H312" stroke="${C.muted}" stroke-width="2" fill="none"/>` + arrow(316, y3, 299, y3); }
  const [l2, y2] = legend(steps, 6, 4 + steps.length * step + 6, 336);
  return [svg("wide", 720, y1 + 14, label, d + l1), svg("phone", 340, y2 + 14, label, m + l2)];
}

function bars(rows, label, unit) {
  const top = Math.max(...rows.map((r) => r[1]));
  const draw = (cls, w) => svg(cls, w, rows.length * 58 + 4, label, rows.map(([name, v, shown], i) => { const y = i * 58, full = w - (cls === "wide" ? 120 : 92); return t(2, y + 16, name, { size: 16, fill: C.muted }) + `<rect x="2" y="${y + 25}" width="${(full * v / top).toFixed(1)}" height="20" rx="5" fill="${C.accent}"/>` + t(2 + full * v / top + 10, y + 41, shown ?? `${v} ${unit}`, { size: 17, weight: 600 }); }).join(""));
  return [draw("wide", 720), draw("phone", 340)];
}

function stairs() {
  const start = Date.parse("2026-12-20T18:39:00+05:45"), end = Date.parse("2026-12-23T10:57:00+05:45");
  const done = ["21T12:20", "21T16:06", "21T18:05", "21T19:09", "21T21:45", "21T23:55", "22T11:47", "22T12:27", "22T13:34", "22T16:39", "22T18:08", "22T20:24", "22T23:10", "23T01:09", "23T10:56"].map((s) => Date.parse(`2026-12-${s}:00+05:45`));
  const label = "Finished features over time: work starts on the evening of 20 December, 6 are merged by midnight on 21 December, 13 by midnight on 22 December and all 15 by 11 in the morning on 23 December.";
  const draw = (cls, w, h) => { const x = (v) => 8 + (w - 70) * (v - start) / (end - start), y = (n) => h - 42 - n * (h - 84) / 15; let p = `M${x(start)} ${y(0)}`; done.forEach((v, i) => { p += `H${x(v).toFixed(1)}V${y(i + 1).toFixed(1)}`; });
    const days = [["21 Dec", "21"], ["22 Dec", "22"], ["23 Dec", "23"]].map(([n, k]) => { const v = x(Date.parse(`2026-12-${k}T00:00:00+05:45`)); return `<path d="M${v} 20V${y(0)}" stroke="${C.line}" stroke-dasharray="3 5"/>` + t(v + 5, h - 16, n, { size: 15, fill: C.muted }); }).join("");
    return svg(cls, w, h, label, `<path d="M8 ${y(0)}H${w - 62}" stroke="${C.line}"/>` + days + `<path d="${p}V${y(0)}Z" fill="${C.accent}" opacity="0.16"/><path d="${p}" stroke="${C.accent}" stroke-width="3" fill="none"/>` + done.map((v, i) => `<circle cx="${x(v).toFixed(1)}" cy="${y(i + 1).toFixed(1)}" r="4" fill="${C.accent}"/>`).join("") + t(x(end) + 12, y(15) + 9, "15", { size: 28, weight: 600 }) + (cls === "wide" ? t(x(end) + 12, y(15) + 28, "done", { size: 15, fill: C.muted }) : "")); };
  return [draw("wide", 720, 300), draw("phone", 340, 250)];
}

function levels() {
  const L = [["1", "Prepares", "You approve"], ["2", "Corrects", "When a test fails"], ["3", "Perseveres", "Waits out an outage"], ["4", "Merges", "When your tests pass"]];
  const label = "Four levels, rising: 1 prepares a change and you approve it, 2 also corrects it when a test fails, 3 also perseveres through an outage, 4 merges when your tests pass. You set the level.";
  const wide = L.map(([n, a, b], i) => { const x = 6 + i * 178, h = 92 + i * 44, y = 250 - h; return `<rect x="${x}" y="${y}" width="170" height="${h}" rx="10" fill="${C.accent}" opacity="${0.4 + i * 0.2}"/><rect x="${x}" y="${y}" width="170" height="${h}" rx="10" fill="none" stroke="${C.accent}"/>` + t(x + 16, y + 34, n, { size: 26, weight: 600, fill: i ? C.ink : C.strong }) + t(x + 16, y + 60, a, { size: 17, weight: 600, fill: i ? C.ink : C.strong }) + t(x + 16, y + 80, b, { size: 14, fill: i ? C.ink : C.strong }); }).join("") + t(6, 28, "More trust, set by you", { size: 16, fill: C.muted });
  const phone = [...L].reverse().map(([n, a, b], r) => { const i = 3 - r, y = r * 74, w = 190 + i * 46; return `<rect x="4" y="${y + 2}" width="${w}" height="64" rx="10" fill="${C.accent}" opacity="${0.4 + i * 0.2}"/><rect x="4" y="${y + 2}" width="${w}" height="64" rx="10" fill="none" stroke="${C.accent}"/>` + t(20, y + 44, n, { size: 26, weight: 600, fill: i ? C.ink : C.strong }) + t(50, y + 29, a, { size: 17, weight: 600, fill: i ? C.ink : C.strong }) + t(50, y + 50, b, { size: 14, fill: i ? C.ink : C.strong }); }).join("");
  return [svg("wide", 720, 256, label, wide), svg("phone", 340, 300, label, phone)];
}

const say = (steps) => steps.map(([w, s], i) => `${i + 1}. ${s} (${WHO[w].name})`).join(". ");
const drawn = (steps, ring) => loop(steps, `The loop. ${say(steps)}${ring ? ". Then it takes the next item" : ""}.`, ring);
const DRAWINGS = {
  "errors-loop": ["your-customers-find-the-bugs-first", drawn([["sindri", "Error becomes a task"], ["sindri", "Start, if you allow it"], ["sindri", "Make it happen again"], ["sindri", "Find the cause"], ["sindri", "Write the fix and a test"], ["tests", "Check everything"], ["you", "Approve"], ["live", "Goes live"]]), "From an error to a fix that is ready to ship. You decide whether it ships."],
  "errors-proof": ["your-customers-find-the-bugs-first", bars([["Attendance emails", 19.6, "20 min"], ["Request without an account", 19.8, "20 min"], ["Cancellation comment", 43.1, "43 min"], ["Visits without a sign-in", 88.8, "89 min"], ["Bank accounts page", 28.2, "28 min"], ["Unreadable web address", 22.2, "22 min"]], "Minutes from start to merged fix for six live Leave Balance errors on 9 December 2026: 20, 20, 43, 89, 28 and 22."), "Six live errors in Leave Balance on 9 December 2026, from start to merged fix."],
  "broken-loop": ["one-broken-change-stops-everyone", drawn([["sindri", "Watch the shared version"], ["sindri", "Rule out a false alarm"], ["sindri", "Find the cause"], ["sindri", "Write the repair"], ["tests", "Check everything"], ["you", "Approve"]]), "From a break to a repair that is ready. You decide once."],
  "security-loop": ["security-updates-that-do-not-wait", drawn([["you", "Ask for a check"], ["sindri", "Find affected parts"], ["sindri", "Update them"], ["sindri", "Repair what breaks"], ["tests", "Check everything"], ["you", "Approve"]]), "One job from the request to your approval, repairs included."],
  "roadmap-loop": ["your-roadmap-is-stuck-behind-your-team", drawn([["you", "Agree what to build"], ["you", "Put it in order"], ["sindri", "Build the next item"], ["tests", "Check it"], ["you", "Approve, or let it merge"], ["sindri", "Go back for the next one"]], true), "You agree the list once. Then the loop keeps turning."],
  "roadmap-proof": ["your-roadmap-is-stuck-behind-your-team", stairs(), "Aegis, 20 to 23 December 2026. Each dot is a feature built, tested and merged."],
  "job-loop": ["how-sindri-works", drawn([["you", "Describe the job"], ["sindri", "Open a record"], ["sindri", "Take a fresh copy"], ["sindri", "Do the work"], ["tests", "Check it"], ["sindri", "Correct what fails"], ["you", "Approve, or let it merge"]]), "Every job takes this path, in this order."],
  "levels": ["how-sindri-works", levels(), "You choose a level for each codebase, and the factory cannot change it."],
  "rooms-loop": ["where-your-code-waits", drawn([["maker", "Write it on a branch"], ["tests", "Check the change"], ["you", "Merge into develop"], ["live", "Staging updates"], ["you", "Try it on staging"], ["you", "Merge into main"], ["tests", "Check the release"], ["live", "Production updates"]]), "Two lines of work and two servers. A change passes two checks and one person before a customer meets it."],
  "release-loop": ["prompts-for-automatic-releases", drawn([["you", "Merge into main"], ["tests", "Run every test again"], ["live", "Build this exact version"], ["live", "Send it to production"], ["live", "Ask the app if it is well"], ["live", "Write the release note"]]), "What one merge into main sets off. If any box fails, the ones after it do not run."],
  "release-proof": ["prompts-for-automatic-releases", bars([["26 December, 2:02 pm", 29, "29 min"], ["27 December, 10:34 am", 39, "39 min"], ["27 December, 12:43 pm", 62, "62 min"], ["27 December, 5:53 pm", 28, "28 min"], ["27 December, 10:14 pm", 21, "21 min"]], "Minutes from a merge into main to the published release for five Leave Balance releases on 26 and 27 December 2026: 29, 39, 62, 28 and 21."), "Leave Balance: from the merge into main to the release note, with nobody doing anything."],
  "live-loop": ["merged-is-not-live", drawn([["sindri", "Fix is merged"], ["you", "Make a release"], ["tests", "Check the release"], ["live", "Send it out"], ["you", "Is the fix in what went out?"], ["you", "Try the customer's steps"], ["you", "Tell the customer"]]), "From merged to a customer who has it. Most lists stop after the first box."],
  "live-proof": ["merged-is-not-live", bars([["A feature, merged 5:01 pm", 32, "32 min"], ["A security update, merged 5:06 pm", 27, "27 min"], ["A steadier test, merged 5:06 pm", 27, "27 min"], ["An email fix, merged 5:06 pm", 27, "27 min"]], "Minutes from merged to live for four Leave Balance changes on 27 December 2026: 32, 27, 27 and 27."), "Leave Balance, 27 December 2026. From merged to live, on a smooth day."],
  "done-loop": ["it-said-done", drawn([["kata", "Find the problem"], ["you", "Fix it, or leave it"], ["sindri", "Write the fix"], ["tests", "Check the change"], ["you", "Merge"], ["tests", "Check what was merged"], ["kata", "Scan again"], ["kata", "Verified, or Still there"]]), "From a finding to proof. Whoever wrote the fix is not asked whether it worked."],
  "done-proof": ["it-said-done", bars([["One package, 26 December", 4, "4 min"], ["One package, 27 December", 2, "2 min"], ["Four packages in one request", 8, "8 min"], ["One package, at the second try", 6, "6 min"], ["The fourth package, asked for again", 10, "10 min"]], "Minutes from our merge to Kata's answer in five real runs on our documentation site, 26 and 27 December 2026: 4, 2, 8, 6 and 10.", "min"), "Five real runs on our own documentation site. From the merge to Kata's answer."],
  "reach-loop": ["what-can-your-agent-reach", drawn([["maker", "List every key by name"], ["you", "Put a copy out of reach"], ["you", "Make smaller keys"], ["you", "Take the big keys away"], ["you", "Settle the three lists"], ["you", "Try something forbidden"], ["you", "Restore the copy once"]]), "Most of these steps are yours. You set them up on one day, and they hold on the evenings when you are tired."],
  "credits-loop": ["when-credits-go-on-its-own-bugs", drawn([["you", "Save a working version"], ["you", "Describe one fault"], ["maker", "Explain the cause"], ["maker", "Make one small change"], ["tests", "Check everything"], ["you", "Try it and its neighbours"], ["you", "Accept it, or go back"]]), "One fault, once round. After two failed rounds, go back and open a fresh conversation."],
  "address-loop": ["preview-is-not-your-address", drawn([["maker", "List traces of the preview"], ["you", "Allow your own address"], ["you", "Fill in the live settings"], ["live", "Publish to your address"], ["you", "Open a private window"], ["you", "Sign up as a stranger"], ["you", "Reset the password"]]), "From the preview to an address that strangers can use. The last three boxes find what the first four missed."],
  "email-loop": ["the-email-never-came", drawn([["maker", "List every email it sends"], ["you", "Open a sending account"], ["you", "Add the three records"], ["maker", "Switch to the new sender"], ["live", "Send the change live"], ["you", "Sign up as a stranger"], ["you", "Read the sending log"]]), "From a test sender to one of your own. The last two boxes are the proof."],
  "uploads-loop": ["where-uploads-go", drawn([["maker", "List what is on the disk"], ["you", "Copy it before a release"], ["you", "Open a file storage"], ["maker", "Save new files there"], ["tests", "Check the change"], ["live", "Send the change live"], ["maker", "Bring the old files over"], ["you", "Upload, release, look again"]]), "From the server's own disk to a place that stays. The copy comes before any release."],
  "password-loop": ["how-your-app-keeps-passwords", drawn([["you", "See how they are kept"], ["maker", "Propose the change"], ["tests", "Check the sign-in"], ["you", "Try it on staging"], ["you", "Merge"], ["live", "Goes live, all hashed"], ["you", "Clear the old copies"], ["you", "Look once more"]]), "From readable to hashed. Your customers keep the password they have."],
  "signup-loop": ["a-thousand-sign-ups-by-morning", drawn([["you", "Count an ordinary day"], ["you", "Confirm every email"], ["maker", "Limit the tries"], ["maker", "Add the human check"], ["tests", "Check who gets in"], ["you", "Join as a stranger"], ["live", "Goes live"], ["you", "Count again in a week"]]), "Three gates, the cheapest first. You count before and after, so you see whom they turn away."],
  "delete-loop": ["delete-my-data", drawn([["maker", "Map where data lives"], ["you", "Choose what must stay"], ["maker", "Build copy and delete"], ["tests", "Try a made-up person"], ["you", "Check who is asking"], ["you", "Send a copy, or delete"], ["you", "Clear outside services"], ["you", "Search again, then answer"]]), "The first four steps you do once. The last four you repeat for each request."],
  "bill-loop": ["the-bill-you-did-not-expect", drawn([["maker", "List what costs money"], ["you", "Set a ceiling at each one"], ["maker", "Move keys to the server"], ["maker", "Count uses per person"], ["tests", "Go one past the limit"], ["you", "Try it as a stranger"], ["you", "Check the usage page"]]), "Seven steps, and the second needs no code. The ceiling holds while the rest is being built."],
  "charged-loop": ["charged-twice", drawn([["maker", "List the payment messages"], ["maker", "Check the seal first"], ["maker", "Remember each message"], ["tests", "Send a fake, then a repeat"], ["you", "Press Resend in test mode"], ["you", "Merge"], ["you", "Match money and orders"]]), "From not knowing to knowing. The last step is yours every week."],
  "restore-loop": ["a-backup-you-have-restored", drawn([["you", "Note three things"], ["maker", "Make an empty database"], ["maker", "Restore last night's copy"], ["maker", "Start a test app on it"], ["you", "Look for your three things"], ["you", "Write down the minutes"], ["maker", "Delete the test copy"]]), "A rehearsal, from the copy to an app you can sign in to. The live database is never touched."],
  "handover-loop": ["can-someone-take-over-your-app", drawn([["maker", "Take a fresh copy"], ["maker", "Start it from the README"], ["tests", "Run that one command"], ["maker", "Change one small thing"], ["tests", "Check the change"], ["you", "Merge, and see it live"], ["you", "Write down every question"]]), "A first day, rehearsed. Every question that comes up is a line missing from a file."],
  "form-loop": ["the-buyer-asked-five-things", drawn([["you", "Sort rows by question"], ["maker", "List packages, licences"], ["maker", "List who gets the data"], ["you", "Add the names and dates"], ["maker", "Mend what cannot wait"], ["tests", "Check each change"], ["you", "Answer, date it, send it"]]), "From a form to answers you can show. The first four boxes fit in one day."],
};
for (const [name, [post, [wide, phone], caption]] of Object.entries(DRAWINGS)) {
  const file = join(src, `${post}.md`), text = readFileSync(file, "utf8"), re = new RegExp(`<!-- drawing: ${name} -->[\\s\\S]*?<!-- /drawing -->`);
  if (!re.test(text)) throw new Error(`${post}.md has no place for ${name}`);
  writeFileSync(file, text.replace(re, () => `<!-- drawing: ${name} -->\n<figure class="drawing">\n${wide}\n${phone}\n<figcaption>${caption}</figcaption>\n</figure>\n<!-- /drawing -->`));
}
