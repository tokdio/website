// Plays each drawing once, as soon as it is seen: nobody waits for one that has
// been scrolled past. A scene is a row of beats (data-beats, in milliseconds); a
// part with data-b="2" arrives in beat 2, after its own delay. The button pauses,
// resumes and plays again. Without this file, or with reduced motion, every
// drawing stands finished, as it is written.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  if (still.matches || !("IntersectionObserver" in window)) return;

  const LABEL = { waiting: "Play", playing: "Pause", paused: "Play", done: "Play again" };

  class Scene {
    constructor(figure) {
      this.figure = figure;
      this.stage = figure.querySelector(".stage") ?? figure;
      this.lengths = figure.dataset.beats.split(" ").map(Number);
      this.parts = [...figure.querySelectorAll(".b")];
      this.captions = [...figure.querySelectorAll(".beats li")];
      this.button = figure.querySelector(".scene-button");
      figure.classList.add("armed");
      this.rewind();
      if (this.button) {
        this.button.hidden = false;
        this.button.addEventListener("click", () => this.press());
      }
    }

    // Back to the start, without anything being seen to move there
    rewind() {
      const { figure } = this;
      figure.classList.add("reset");
      figure.classList.remove("playing", "done");
      figure.dataset.beat = 0;
      for (const part of this.parts) part.classList.remove("on");
      for (const caption of this.captions) caption.classList.remove("now", "done");
      figure.getBoundingClientRect();
      figure.classList.remove("reset");
      this.state = "waiting";
      this.label();
    }

    show(beat) {
      this.beat = beat;
      this.left = this.lengths[beat - 1];
      this.figure.dataset.beat = beat;
      this.figure.style.setProperty("--len", `${this.left}ms`);
      for (const part of this.parts) {
        if (Number(part.dataset.b) === beat) part.classList.add("on");
      }
      this.captions.forEach((caption, i) => {
        caption.classList.toggle("done", i < beat - 1);
        caption.classList.toggle("now", i === beat - 1);
      });
    }

    run() {
      this.since = performance.now();
      this.timer = setTimeout(() => {
        if (this.beat < this.lengths.length) {
          this.show(this.beat + 1);
          this.run();
        } else {
          this.finish();
        }
      }, this.left);
    }

    play() {
      if (this.state === "paused") {
        for (const motion of this.motions("paused")) motion.play();
      } else {
        this.show(1);
      }
      this.state = "playing";
      this.figure.classList.add("playing");
      this.label();
      this.run();
    }

    pause() {
      clearTimeout(this.timer);
      this.left -= performance.now() - this.since;
      for (const motion of this.motions("running")) motion.pause();
      this.state = "paused";
      this.label();
    }

    finish() {
      this.state = "done";
      this.figure.classList.remove("playing");
      this.figure.classList.add("done");
      for (const caption of this.captions) caption.classList.replace("now", "done");
      this.label();
    }

    press() {
      if (this.state === "playing") return this.pause();
      if (this.state === "done") this.rewind();
      this.play();
    }

    motions(state) {
      const all = this.figure.getAnimations?.({ subtree: true }) ?? [];
      return all.filter((motion) => motion.playState === state);
    }

    label() {
      if (this.button) this.button.textContent = LABEL[this.state];
    }

    // Motion was turned off: the finished drawing comes back
    stop() {
      clearTimeout(this.timer);
      this.figure.classList.remove("armed", "playing", "done");
      delete this.figure.dataset.beat;
      if (this.button) this.button.hidden = true;
    }
  }

  const scenes = [...document.querySelectorAll(".scene")].map((figure) => new Scene(figure));
  const seen = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        seen.unobserve(entry.target);
        const scene = scenes.find((one) => one.stage === entry.target);
        if (scene.state === "waiting") scene.play();
      }
    },
    { threshold: 0.5 },
  );
  for (const scene of scenes) seen.observe(scene.stage);

  still.addEventListener("change", () => {
    if (!still.matches) return;
    seen.disconnect();
    for (const scene of scenes) scene.stop();
  });
})();

// The text for a coding agent. Without a clipboard the button stays away.
(() => {
  const button = document.getElementById("copy-prompt");
  if (!button || !navigator.clipboard) return;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById("prompt-text").textContent);
      button.textContent = "Copied";
      window.umami?.track("kata_text_copied", { source: window.tokdioSource?.source_site });
    } catch {
      button.textContent = "Select it and copy by hand";
    }
    setTimeout(() => (button.textContent = "Copy the text"), 3000);
  });
})();

// Counts which way people take from here: names of steps and the site that sent
// them, nothing about the person. The counter itself stays off for browsers that ask for it.
(() => {
  const count = (name) => window.umami?.track(name, { source: window.tokdioSource?.source_site });
  // The pages under kata/ name their own step.
  addEventListener("load", () => count(document.body.dataset.opened ?? "kata_page_opened"));
  const pre = document.getElementById("prompt-text");
  pre?.addEventListener("copy", () => count("kata_text_copied"));
  document.getElementById("hermes-command")?.addEventListener("copy", () => count("kata_hermes_copied"));
  document.addEventListener("click", (event) => {
    const href = event.target.closest?.("a")?.href ?? "";
    if (href.startsWith("https://youtu.be/")) count("kata_film_opened");
    else if (href.startsWith("https://github.com/tokdio/hermes-plugin")) count("kata_code_opened");
  });
  let started = false;
  document.getElementById("waitlist")?.addEventListener("input", () => {
    if (!started) count("kata_list_started");
    started = true;
  });
})();
