// Tokdio's own choice list, shared by the website and Kata. It behaves like the
// Select of RecapCRM (apps/web/src/components/primitives/Select.tsx).
//
// Every <select> becomes a button with a list. The <select> stays in the form,
// out of sight, and keeps the value, so forms, labels and checks work as before.
// Without this script the browser's own list is there.
(() => {
  const TYPING_PAUSE = 700;
  const ROWS_PER_PAGE = 8;
  const phone = matchMedia("(max-width: 40rem)");
  let count = 0;

  function replace(select) {
    const id = `choice-${++count}`;
    const label = select.labels[0];
    const box = document.createElement("div");
    box.className = "choice";
    box.innerHTML = `
      <button type="button" class="choice-field" role="combobox" id="${id}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-list">
        <span></span>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3.500 6 4.500 4.500L12.500 6" fill="none" stroke="currentColor" stroke-width="1.750" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="choice-shade" hidden></div>
      <div class="choice-panel" hidden>
        <p class="choice-title" aria-hidden="true"></p>
        <div role="listbox" id="${id}-list" tabindex="-1"></div>
      </div>`;
    const [field, shade, panel] = box.children;
    const list = panel.lastElementChild;
    const text = field.firstElementChild;
    // The words of the label without a note such as "Optional".
    const name = label ? label.firstChild.textContent.trim() : select.getAttribute("aria-label") || "";
    panel.firstElementChild.textContent = name;
    list.setAttribute("aria-label", name);
    if (label) {
      label.id ||= `${id}-label`;
      label.htmlFor = id;
      field.setAttribute("aria-labelledby", `${label.id} ${id}`);
    }

    const options = [...select.options];
    const rows = options.map((option, index) => {
      const row = document.createElement("div");
      row.id = `${id}-${index}`;
      row.setAttribute("role", "option");
      row.className = option.value ? "choice-row" : "choice-row none";
      row.innerHTML = `<span></span><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3 8.500 3.250 3.250L13 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      row.firstElementChild.textContent = option.text;
      return row;
    });
    list.append(...rows);

    let current = 0;
    let typed = "";
    let typedAt = 0;
    const isOpen = () => !panel.hidden;

    function show() {
      const chosen = select.options[select.selectedIndex];
      text.textContent = chosen?.text ?? "";
      field.classList.toggle("empty", !chosen?.value);
      rows.forEach((row, index) => row.setAttribute("aria-selected", index === select.selectedIndex));
    }

    function moveTo(index, scroll = true) {
      rows[current]?.classList.remove("current");
      current = Math.min(Math.max(index, 0), rows.length - 1);
      rows[current].classList.add("current");
      field.setAttribute("aria-activedescendant", rows[current].id);
      if (scroll) rows[current].scrollIntoView({ block: "nearest" });
    }

    function open() {
      panel.hidden = false;
      shade.hidden = !phone.matches;
      const below = innerHeight - field.getBoundingClientRect().bottom;
      box.classList.toggle("above", !phone.matches && below < panel.offsetHeight + 16);
      field.setAttribute("aria-expanded", "true");
      moveTo(select.selectedIndex);
    }

    function close() {
      panel.hidden = true;
      shade.hidden = true;
      field.setAttribute("aria-expanded", "false");
      field.removeAttribute("aria-activedescendant");
    }

    function pick(index) {
      close();
      field.focus();
      if (index === select.selectedIndex) return;
      select.selectedIndex = index;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }

    function seek(key) {
      const now = Date.now();
      typed = now - typedAt > TYPING_PAUSE ? key : typed + key;
      typedAt = now;
      const start = typed.length > 1 ? current : current + 1;
      for (let step = 0; step < rows.length; step++) {
        const index = (start + step) % rows.length;
        if (options[index].text.toLowerCase().startsWith(typed.toLowerCase())) return moveTo(index);
      }
    }

    field.addEventListener("click", () => (isOpen() ? close() : open()));
    field.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const letter = event.key.length === 1 && event.key !== " ";
      if (!isOpen()) {
        if (letter || ["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(event.key)) {
          event.preventDefault();
          open();
          if (letter) seek(event.key);
          if (event.key === "Home") moveTo(0);
          if (event.key === "End") moveTo(rows.length - 1);
        }
        return;
      }
      const next = {
        ArrowDown: current + 1,
        ArrowUp: current - 1,
        PageDown: current + ROWS_PER_PAGE,
        PageUp: current - ROWS_PER_PAGE,
        Home: 0,
        End: rows.length - 1,
      }[event.key];
      if (event.key === "Tab") return pick(current);
      if (next !== undefined) moveTo(next);
      else if (event.key === "Enter" || event.key === " ") pick(current);
      else if (event.key === "Escape") close();
      else if (letter) seek(event.key);
      else return;
      event.preventDefault();
    });
    // The list never takes the focus, so the field keeps it while one chooses.
    panel.addEventListener("pointerdown", (event) => event.preventDefault());
    rows.forEach((row, index) => {
      row.addEventListener("pointermove", () => index !== current && moveTo(index, false));
      row.addEventListener("click", () => pick(index));
    });
    shade.addEventListener("click", close);
    field.addEventListener("blur", close);
    select.addEventListener("change", show);
    select.form?.addEventListener("reset", () => setTimeout(show));

    select.after(box);
    select.hidden = true;
    show();
  }

  document.querySelectorAll("select").forEach(replace);
})();
