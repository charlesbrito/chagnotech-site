
import { useEffect } from "react";
import Lenis from "lenis";

const REVEAL_SELECTOR = '[data-reveal="mask"]';
const HERO_SELECTOR = "[data-hero-enter]";

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const REVEAL_OPTIONS: KeyframeAnimationOptions = {
  duration: 1250,
  easing: EASING,
  fill: "both",
};

const HERO_OPTIONS: KeyframeAnimationOptions = {
  duration: 1100,
  easing: EASING,
  fill: "both",
};

/**
 * Inicializa a rolagem suave com Lenis.
 */
function initializeLenis() {
  const lenis = new Lenis({
    lerp: 0.075,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 0.8,
    touchMultiplier: 1.1,
    anchors: true,
  });

  let frameId = 0;

  const raf = (time: number) => {
    lenis.raf(time);
    frameId = window.requestAnimationFrame(raf);
  };

  frameId = window.requestAnimationFrame(raf);

  return () => {
    window.cancelAnimationFrame(frameId);
    lenis.destroy();
  };
}

/**
 * Revela elementos da esquerda para a direita.
 */
function initializeReveal() {
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
  );

  const animations: Animation[] = [];

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target as HTMLElement;

        if (element.dataset.revealed === "true") {
          currentObserver.unobserve(element);
          return;
        }

        const siblings = Array.from(
          element.parentElement?.querySelectorAll<HTMLElement>(
            REVEAL_SELECTOR,
          ) ?? [],
        );

        const index = siblings.indexOf(element);
        const delay = Math.min(Math.max(index, 0) * 140, 420);

        const animation = element.animate(
          [
            {
              opacity: 0,
              clipPath: "inset(0 100% 0 0)",
              transform: "translate3d(-12px, 0, 0)",
            },
            {
              opacity: 1,
              clipPath: "inset(0 0 0 0)",
              transform: "translate3d(0, 0, 0)",
            },
          ],
          {
            ...REVEAL_OPTIONS,
            delay,
          },
        );

        animations.push(animation);

        element.dataset.revealed = "true";
        currentObserver.unobserve(element);
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -8% 0px",
    },
  );

  elements.forEach((element) => observer.observe(element));

  return () => {
    observer.disconnect();

    animations.forEach((animation) => animation.cancel());

    elements.forEach((element) => {
      delete element.dataset.revealed;
    });
  };
}

/**
 * Animação inicial do Hero.
 */
function initializeHero() {
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>(HERO_SELECTOR),
  );

  const animations = elements.map((element, index) =>
    element.animate(
      [
        {
          opacity: 0,
          transform: "translate3d(0, 18px, 0)",
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0)",
        },
      ],
      {
        ...HERO_OPTIONS,
        delay: index * 160,
      },
    ),
  );

  return () => {
    animations.forEach((animation) => animation.cancel());
  };
}

/**
 * Efeitos globais de rolagem e entrada.
 */
export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const previousScrollPadding = root.style.scrollPaddingTop;

    root.style.scrollPaddingTop = "90px";

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      return () => {
        root.style.scrollPaddingTop = previousScrollPadding;
      };
    }

    const destroyLenis = initializeLenis();
    const destroyReveal = initializeReveal();
    const destroyHero = initializeHero();

    return () => {
      destroyHero();
      destroyReveal();
      destroyLenis();

      root.style.scrollPaddingTop = previousScrollPadding;
    };
  }, []);

  return null;
}
