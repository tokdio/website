// Plays each story once when it comes into view, on its first drawing. Without
// this file, or with reduced motion, the three stills are shown instead.
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const LENGTH = { 1: 2600, 2: 5600, 3: 3200 };

  for (const story of document.querySelectorAll(".story")) {
    const stage = story.querySelector("svg");
    const button = story.querySelector("button");
    let beat = 1;
    let left = LENGTH[1];
    let since = 0;
    let timer = 0;
    let state = "waiting";

    const show = (next) => {
      beat = next;
      left = LENGTH[next];
      stage.dataset.beat = next;
      story.dataset.now = next;
    };
    const run = () => {
      since = performance.now();
      timer = setTimeout(() => {
        if (beat === 3) {
          state = "done";
          button.textContent = "Play again";
          return;
        }
        show(beat + 1);
        run();
      }, left);
    };
    const moving = () => story.getAnimations({ subtree: true });
    const play = () => {
      state = "playing";
      button.textContent = "Pause";
      story.classList.add("playing");
      run();
    };
    const pause = () => {
      clearTimeout(timer);
      left -= performance.now() - since;
      moving().forEach((animation) => animation.pause());
      state = "paused";
      button.textContent = "Play";
    };

    show(1);
    button.textContent = "Play";
    button.addEventListener("click", () => {
      if (state === "playing") return pause();
      if (state === "paused") moving().forEach((animation) => animation.play());
      if (state === "done") {
        story.classList.remove("playing");
        show(1);
        stage.getBoundingClientRect();
      }
      play();
    });

    if (!("IntersectionObserver" in window)) continue;
    const observer = new IntersectionObserver(
      (entries) => {
        if (still.matches || !entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (state === "waiting") play();
      },
      { threshold: 0.6 },
    );
    observer.observe(stage);
  }
  // Someone who turns motion off gets the stills, the first one included
  still.addEventListener("change", () => {
    if (!still.matches) return;
    for (const svg of document.querySelectorAll(".frames li:first-child svg")) svg.dataset.beat = 1;
  });
})();
