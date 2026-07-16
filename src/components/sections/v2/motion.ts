export const V2_EASE = [0.21, 0.47, 0.32, 0.98] as const;

export const V2_DURATION = 0.6;

export const V2_SECTION_PY = "py-24 md:py-32 lg:py-36";

export const v2FadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: V2_DURATION, delay, ease: V2_EASE },
});

export const v2FadeInView = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" as const },
  transition: { duration: V2_DURATION, delay, ease: V2_EASE },
});

export const v2StepTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: V2_DURATION, ease: V2_EASE },
};
