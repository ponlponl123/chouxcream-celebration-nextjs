import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function animateParallaxY(
  trigger: HTMLElement,
  selector: string,
  y: number,
  scrub = 1.2,
) {
  const el = trigger.querySelector<HTMLElement>(selector);

  if (!el) return;

  gsap.fromTo(
    el,
    { y },
    {
      y: -y,
      ease: "none",
      scrollTrigger: {
        trigger,
        start: "top bottom",
        end: "bottom top",
        scrub,
        invalidateOnRefresh: true,
      },
    },
  );
}

export function animateTextParallax(
  trigger: HTMLElement,
  titleSelector: string,
  descSelector: string,
  {
    titleY = 60,
    descY = 120,
    scrub = 1.2,
  }: { titleY?: number; descY?: number; scrub?: number } = {},
) {
  animateParallaxY(trigger, titleSelector, titleY, scrub);
  animateParallaxY(trigger, descSelector, descY, scrub);
}
