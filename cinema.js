import { createAtmosphere } from "./atmosphere.js?v=cinema-1";

const settle = [.16, 1, .3, 1];
const tiltTargets = ".day-card, .guide-card, .award-card, .achievement-teaser";
let studio;
let requestedScene;

export function syncStudio(app, state) {
  requestedScene = state;
  if (!studio) {
    studio = new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      .then(() => import("./studio.js?v=stride-4"))
      .then(({ createStudio }) => createStudio(app))
      .catch(() => {
        document.documentElement.dataset.webgl = "fallback";
        return null;
      });
  }
  void studio.then((present) => {
    if (requestedScene === state) present?.(state);
  });
}

function titleWords(heading) {
  if (!heading) return [];
  const text = heading.textContent.trim();
  const words = text.split(/\s+/).reduce((groups, word) => {
    // Keep short Russian conjunctions and prepositions with the following word.
    const previous = groups.at(-1);
    if (previous && /^(и|в|на|для|с)$/i.test(previous)) groups[groups.length - 1] = `${previous}\u00a0${word}`;
    else groups.push(word);
    return groups;
  }, []);
  const masks = words.map((word) => {
    const mask = document.createElement("span");
    const layer = document.createElement("span");
    mask.className = "word-mask";
    layer.className = "word-layer";
    layer.textContent = word;
    mask.append(layer);
    return mask;
  });
  heading.replaceChildren(...masks.flatMap((mask, index) => index ? [" ", mask] : [mask]));
  return masks.map((mask) => mask.firstElementChild);
}

function pointerLighting(app, options) {
  let target;
  let frame = 0;
  let point;
  const selector = `.training-poster, ${tiltTargets}, .button.primary`;
  const variables = ["--light-x", "--light-y", "--turn-x", "--turn-y", "--pull-x", "--pull-y"];

  function clear() {
    if (!target) return;
    for (const property of variables) target.style.removeProperty(property);
    target = undefined;
  }

  function paint() {
    frame = 0;
    if (!point) return;
    const { surface, x, y } = point;
    if (target !== surface) {
      clear();
      target = surface;
    }
    const box = target.getBoundingClientRect();
    const horizontal = Math.min(1, Math.max(0, (x - box.left) / box.width));
    const vertical = Math.min(1, Math.max(0, (y - box.top) / box.height));
    target.style.setProperty("--light-x", `${horizontal * 100}%`);
    target.style.setProperty("--light-y", `${vertical * 100}%`);
    target.style.setProperty("--turn-x", `${(.5 - vertical) * 5}deg`);
    target.style.setProperty("--turn-y", `${(horizontal - .5) * 6}deg`);
    target.style.setProperty("--pull-x", `${(horizontal - .5) * 7}px`);
    target.style.setProperty("--pull-y", `${(vertical - .5) * 5}px`);
  }

  app.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const surface = event.target.closest(selector);
    if (!surface) return;
    point = { surface, x: event.clientX, y: event.clientY };
    if (!frame) frame = requestAnimationFrame(paint);
  }, options);
  app.addEventListener("pointerout", (event) => {
    if (!point || point.surface.contains(event.relatedTarget)) return;
    point = undefined;
    clear();
  }, options);
  return () => {
    cancelAnimationFrame(frame);
    clear();
  };
}

export function mountCinema(app, enabled, entering) {
  const motion = globalThis.Motion;
  if (!enabled || !motion?.animate || !("IntersectionObserver" in window)) return () => {};
  const { animate, inView, stagger, hover } = motion;
  const cleanup = [];
  const playing = new Set();
  const savedStyles = new Map();
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };

  function rememberStyles(target, properties) {
    const nodes = target instanceof Element ? [target] : target;
    for (const node of nodes) {
      if (!savedStyles.has(node)) savedStyles.set(node, new Map());
      const saved = savedStyles.get(node);
      for (const property of properties) {
        const key = property === "scale" ? "transform" : property;
        if (!saved.has(key)) saved.set(key, node.style.getPropertyValue(key));
      }
    }
  }

  function play(target, values, config) {
    rememberStyles(target, Object.keys(values));
    const action = animate(target, values, config);
    playing.add(action);
    Promise.resolve(action).then(() => playing.delete(action), () => playing.delete(action));
    return action;
  }

  if (entering) {
    play(app, { opacity: [.62, 1], translate: ["0 10px", "0 0px"] }, { duration: .39, ease: settle });
  }

  const hero = app.querySelector(".training-poster");
  const words = hero || app.querySelector('.exercise-list') ? [] : titleWords(app.querySelector("h1"));
  if (words.length) {
    play(words, {
      transform: ["translateY(108%)", "translateY(0)"],
      opacity: [.22, 1],
      filter: ["blur(5px)", "blur(0px)"],
    }, { duration: .78, delay: stagger(.055, { startDelay: hero ? .14 : .035 }), ease: settle });
  }

  cleanup.push(inView(app.querySelectorAll("[data-reveal]"), (element) => {
    element.classList.add("is-visible");
    const order = Number(element.style.getPropertyValue("--reveal-order")) || 0;
    play(element, {
      translate: ["0 12px", "0 0px"],
      opacity: [.91, 1],
    }, { duration: .32, delay: Math.min(order, 2) * .065, ease: settle });
  }, { amount: .15 }));

  if (hero) {
    if (window.matchMedia("(min-width: 901px) and (hover: hover) and (pointer: fine)").matches) {
      let atmosphere;
      cleanup.push(inView(hero, () => {
        if (atmosphere === undefined) atmosphere = createAtmosphere(hero.querySelector(".scene-air"));
        atmosphere?.start();
        return () => atmosphere?.pause();
      }, { amount: .1 }), () => atmosphere?.dispose());
    }
  }

  if (window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches) {
    cleanup.push(pointerLighting(app, options));
    cleanup.push(hover(app.querySelectorAll(".button.primary"), (button) => {
      let action = play(button, { filter: "brightness(1.12)" }, { duration: .24, ease: settle });
      return () => {
        action.stop();
        action = play(button, { filter: "brightness(1)" }, { duration: .3, ease: settle });
      };
    }));
  }

  return () => {
    listeners.abort();
    for (const stop of cleanup) stop();
    for (const action of playing) action.stop();
    playing.clear();
    for (const [node, styles] of savedStyles) {
      for (const [property, value] of styles) {
        if (value) node.style.setProperty(property, value);
        else node.style.removeProperty(property);
      }
    }
  };
}
