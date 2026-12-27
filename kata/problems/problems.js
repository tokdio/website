// Each problem has a prompt and what Kata's check says. With this script they
// become two tabs, and the prompt gets a button that copies it.
for (const box of document.querySelectorAll(".two")) {
  const problem = box.closest("li").id;
  const panels = [...box.children];
  const tabs = document.createElement("div");
  tabs.className = "tabs";
  tabs.setAttribute("role", "tablist");
  tabs.setAttribute("aria-label", box.closest("li").querySelector("h2").textContent);

  const buttons = panels.map((panel, at) => {
    const heading = panel.querySelector("h3");
    const button = document.createElement("button");
    button.type = "button";
    button.id = `${problem}-tab-${at}`;
    button.textContent = heading.textContent;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", `${problem}-panel-${at}`);
    heading.remove();
    panel.id = `${problem}-panel-${at}`;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", button.id);
    panel.tabIndex = 0;
    button.addEventListener("click", () => show(at));
    return button;
  });
  const show = (chosen) => {
    buttons.forEach((button, at) => {
      button.setAttribute("aria-selected", at === chosen);
      button.tabIndex = at === chosen ? 0 : -1;
      panels[at].hidden = at !== chosen;
    });
  };
  tabs.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (buttons.indexOf(document.activeElement) + step + buttons.length) % buttons.length;
    show(next);
    buttons[next].focus();
  });
  tabs.append(...buttons);
  box.prepend(tabs);
  show(0);

  if (!navigator.clipboard) continue;
  const prompt = box.querySelector("pre");
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "copy";
  copy.setAttribute("aria-live", "polite");
  copy.textContent = "Copy the prompt";
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(prompt.textContent);
      copy.textContent = "Copied";
      window.umami?.track("kata_prompt_copied", { source: window.tokdioSource?.source_site, problem });
    } catch {
      copy.textContent = "Select it and copy by hand";
    }
    setTimeout(() => (copy.textContent = "Copy the prompt"), 3000);
  });
  prompt.after(copy);
}
