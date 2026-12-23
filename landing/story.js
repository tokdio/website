// Plays each story once when it comes into view, on its first drawing, one story
// at a time. Out of view it waits. When all is quiet, one small thing in each
// finished story still moves, and the button stops that too. Without this file,
// or with reduced motion, the three stills are shown instead.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  if (still.matches || !("IntersectionObserver" in window)) {
    document.documentElement.classList.remove("js");
    return;
  }

  const players = [];
  let playing = null;

  class Player {
    constructor(story) {
      this.story = story;
      this.stage = story.querySelector("svg");
      this.toggle = story.querySelector(".toggle");
      this.again = story.querySelector(".again");
      const result = story.closest(".result")?.querySelector(".figure[data-count]");
      this.count = result && { on: result, words: result.textContent, ends: result.dataset.count.split(" ").map(Number) };
      this.lengths = story.dataset.lengths.split(" ").map(Number);
      this.seen = 0;
      this.state = "waiting"; // then playing, paused, done
      this.held = false; // stopped by the visitor, so only the visitor starts it
      this.show(1);
      this.label();
      this.toggle.addEventListener("click", () => {
        if (this.state === "playing") {
          this.held = true;
          this.pause();
        } else {
          this.held = this.state === "done" && !this.held;
          if (this.state !== "done") this.play();
        }
        settle();
      });
      this.again.addEventListener("click", () => {
        this.held = false;
        this.story.classList.remove("playing", "done", "resting");
        this.show(1);
        this.stage.getBoundingClientRect();
        this.state = "waiting";
        this.toggle.focus({ preventScroll: true });
        this.play();
        settle();
      });
    }

    show(beat) {
      this.beat = beat;
      this.left = this.lengths[beat - 1];
      this.story.style.setProperty("--len", `${this.left}ms`);
      this.stage.dataset.beat = beat;
      this.story.dataset.now = beat;
      if (beat === 3 && this.state === "playing") this.tally();
    }

    // Counts the large figure in; it is never left on a number that is not true
    tally() {
      if (!this.count) return;
      const { on, words, ends } = this.count;
      const started = performance.now();
      const step = (now) => {
        const part = Math.min(1, (now - started) / 1100);
        const done = part === 1 || this.state !== "playing" || this.beat !== 3;
        const value = Math.round(ends[0] + (ends[1] - ends[0]) * (1 - (1 - part) ** 2));
        on.textContent = done ? words : words.replace(/\d+$/, value);
        if (!done) requestAnimationFrame(step);
      };
      step(started);
    }

    run() {
      this.since = performance.now();
      this.timer = setTimeout(() => {
        if (this.beat < 3) {
          this.show(this.beat + 1);
          this.run();
          return;
        }
        this.state = "done";
        this.story.classList.add("done");
        playing = null;
        settle();
      }, this.left);
    }

    play() {
      if (playing && playing !== this) playing.pause();
      playing = this;
      if (this.state === "paused") {
        for (const animation of this.animations("paused")) animation.play();
      }
      this.state = "playing";
      this.story.classList.add("playing");
      this.run();
    }

    pause() {
      clearTimeout(this.timer);
      this.left -= performance.now() - this.since;
      for (const animation of this.animations("running")) animation.pause();
      this.state = "paused";
      playing = null;
    }

    animations(state) {
      return this.story.getAnimations({ subtree: true }).filter((animation) => animation.playState === state);
    }

    label() {
      const going = this.state === "playing" || (this.state === "done" && !this.held);
      this.toggle.textContent = going ? "Pause" : "Play";
      this.story.classList.toggle("running", this.state === "playing");
    }
  }

  // Decides who may move, after anything has changed
  function settle() {
    if (playing && playing.seen < 0.25) playing.pause();
    // Someone who has just pressed Pause does not want the neighbour to start
    const hushed = players.some((p) => p.held && p.state === "paused" && p.seen >= 0.25);
    if (!playing && !hushed) {
      const next = players.find((p) => ["waiting", "paused"].includes(p.state) && !p.held && p.seen >= 0.6);
      next?.play();
    }
    // One thing moves at a time: the cup if it is in view, or else the finished
    // story that is seen best
    const steaming = Boolean(cup?.on && cup.seen && !playing);
    const finished = players.filter((p) => p.state === "done" && !p.held && p.seen >= 0.25);
    const best = finished.sort((one, other) => other.seen - one.seen)[0];
    for (const p of players) {
      p.story.classList.toggle("resting", p === best && !playing && !steaming);
      p.label();
    }
    cup?.parent.classList.toggle("resting", steaming);
    if (reply?.seen && !playing && reply.on.classList.contains("unread")) {
      reply.on.classList.replace("unread", "arriving");
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (cup && entry.target === cup.parent) cup.seen = entry.isIntersecting;
        else if (entry.target === reply?.on) reply.seen = entry.intersectionRatio >= 0.6;
        else players.find((p) => p.stage === entry.target).seen = entry.isIntersecting ? entry.intersectionRatio : 0;
      }
      settle();
    },
    { threshold: [0, 0.25, 0.6] },
  );

  // The cup beside the form steams until it is pressed
  let cup = null;
  const mug = document.querySelector(".cup");
  if (mug) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cup";
    button.setAttribute("aria-label", "Steam");
    button.setAttribute("aria-pressed", "true");
    button.append(...mug.childNodes);
    mug.replaceWith(button);
    cup = { parent: button.parentElement, on: true, seen: false };
    button.addEventListener("click", () => {
      cup.on = !cup.on;
      button.setAttribute("aria-pressed", String(cup.on));
      settle();
    });
  }

  // The closing headline, where it answers the messages in the opening
  const headline = document.querySelector(".reply");
  const reply = headline && { on: headline, seen: false };
  reply?.on.classList.add("unread");

  for (const story of document.querySelectorAll(".story")) players.push(new Player(story));
  for (const player of players) observer.observe(player.stage);
  if (cup) observer.observe(cup.parent);
  if (reply) observer.observe(reply.on);

  // Someone who turns motion off gets the stills, the first one included
  still.addEventListener("change", () => {
    if (!still.matches) return;
    if (playing) playing.pause();
    observer.disconnect();
    document.documentElement.classList.remove("js");
    for (const player of players) player.stage.dataset.beat = 1;
  });
})();
