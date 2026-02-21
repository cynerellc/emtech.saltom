import type { gsap as GsapType } from "gsap";

export const fadeInUp = {
  from: { opacity: 0, y: 40 },
  to: { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" },
};

export const fadeInLeft = {
  from: { opacity: 0, x: -50 },
  to: { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" },
};

export const fadeInRight = {
  from: { opacity: 0, x: 50 },
  to: { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" },
};

export const scaleIn = {
  from: { opacity: 0, scale: 0.95 },
  to: { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" },
};

export const staggerChildren = (stagger = 0.1) => ({
  from: { opacity: 0, y: 30 },
  to: { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger },
});

export const counterAnimation = (
  gsap: typeof GsapType,
  element: HTMLElement,
  endValue: number,
  duration = 2
) => {
  const obj = { value: 0 };
  return gsap.to(obj, {
    value: endValue,
    duration,
    ease: "power1.out",
    onUpdate: () => {
      element.textContent = Math.round(obj.value).toLocaleString();
    },
  });
};

export const scrollTriggerDefaults = {
  start: "top 85%",
  end: "bottom 20%",
  toggleActions: "play none none none",
};
