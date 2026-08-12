export const EASE_LUXURY: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_EDITORIAL: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay, ease: EASE_LUXURY },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 1.1, delay, ease: EASE_LUXURY },
  }),
};

export const maskUp = {
  hidden: { y: "110%" },
  show: (delay = 0) => ({
    y: "0%",
    transition: { duration: 1, delay, ease: EASE_LUXURY },
  }),
};

export const staggerChildren = (stagger = 0.08, delayChildren = 0) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

export const scaleIn = {
  hidden: { opacity: 0, scale: 1.08 },
  show: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, delay, ease: EASE_LUXURY },
  }),
};
