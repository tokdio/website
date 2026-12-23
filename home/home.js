// The home page's moving parts. Without this file the page still reads in full:
// the pile is already sorted, every job is listed and the address is there.
const $ = (id) => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)");

// Runs once, when enough of the element can be seen.
function whenSeen(element, run, threshold) {
  if (!("IntersectionObserver" in window)) return run();
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      run();
    },
    { threshold },
  );
  observer.observe(element);
}

// The pile sorts itself; the last slip waits for the visitor.
{
  const pile = $("pile");
  const status = $("pile-status");
  const approve = $("approve");
  const again = $("pile-again");
  const waiting = status.textContent;
  let timers = [];
  const later = (run, ms) => timers.push(setTimeout(run, ms));

  const sort = () => {
    pile.dataset.state = "sorted";
    later(() => (status.textContent = waiting), still.matches ? 0 : 1700);
  };
  const start = () => {
    timers.forEach(clearTimeout);
    timers = [];
    if (still.matches) return sort();
    status.textContent = "Nine jobs are waiting.";
    later(sort, 1100);
  };

  if (!still.matches) status.textContent = "Nine jobs are waiting.";
  whenSeen(pile, start, 0.35);

  approve.addEventListener("click", () => {
    timers.forEach(clearTimeout);
    pile.dataset.state = "approved";
    status.textContent = "That was the only part that needed you.";
    again.hidden = false;
    again.focus({ preventScroll: true });
    approve.hidden = true;
  });
  again.addEventListener("click", () => {
    approve.hidden = false;
    approve.focus({ preventScroll: true });
    again.hidden = true;
    delete pile.dataset.state;
    start();
  });
}

// The jobs become tabs; each choice is also a tick in the form.
{
  const jobs = $("jobs");
  const panels = [...jobs.querySelectorAll(".job")];
  const list = document.createElement("div");
  list.className = "tabs";
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", "Jobs");
  const tabs = panels.map((panel) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.id = `tab-${panel.id}`;
    tab.textContent = panel.querySelector("h3").textContent;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    list.append(tab);
    return tab;
  });

  const show = (index, walk) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
      panels[i].querySelector(".route").classList.toggle("walk", walk && i === index);
    });
  };
  tabs.forEach((tab, i) => {
    // A click made with the keyboard has no detail, and gets no animation
    tab.addEventListener("click", (event) => show(i, event.detail > 0));
    tab.addEventListener("keydown", (event) => {
      const last = tabs.length - 1;
      const to = {
        ArrowRight: i === last ? 0 : i + 1,
        ArrowLeft: i === 0 ? last : i - 1,
        Home: 0,
        End: last,
      }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      show(to, false);
      tabs[to].focus();
    });
  });
  jobs.prepend(list);
  show(0, false);

  const picks = [...jobs.querySelectorAll("[data-pick]")];
  const boxes = [...$("brief").querySelectorAll("[type=checkbox]")];
  const sync = () => {
    for (const pick of picks) {
      const on = boxes.find((box) => box.dataset.job === pick.dataset.pick).checked;
      pick.setAttribute("aria-pressed", String(on));
      pick.textContent = on ? "On your list" : "Add to my audit";
    }
    const count = boxes.filter((box) => box.checked).length;
    $("picked").textContent = count
      ? `${count} ${count === 1 ? "job is" : "jobs are"} on your list, waiting in the form below.`
      : "";
  };
  for (const pick of picks) {
    pick.addEventListener("click", () => {
      const box = boxes.find((item) => item.dataset.job === pick.dataset.pick);
      box.checked = !box.checked;
      sync();
    });
  }
  for (const box of boxes) box.addEventListener("change", sync);
  sync();
}

// The results draw themselves once.
for (const exhibit of document.querySelectorAll("[data-draw]")) {
  if (still.matches || !("IntersectionObserver" in window)) continue;
  exhibit.dataset.draw = "waiting";
  whenSeen(exhibit, () => (exhibit.dataset.draw = "drawn"), 0.4);
}

// The owner arrives once: the name, the portrait, then the three seats.
{
  const owner = $("owner");
  if (!still.matches && "IntersectionObserver" in window) {
    owner.dataset.seen = "waiting";
    whenSeen(owner, () => (owner.dataset.seen = "seen"), 0.15);
  }
}

// Command or Control with Enter sends the form from the message box.
$("message").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) event.target.form.requestSubmit();
});
