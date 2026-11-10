import type { Transition, Variants } from 'motion/react';

// Valores do 07 (Motion e acessibilidade) em segundos. Só transform, opacity e clip-path.
export const duration = {
  fast: 0.12, // hover de botão
  cut: 0.24, // corte seco da foto
  line: 0.4, // linha da malha se desenhando
  month: 0.117, // preenchimento: um mês a cada 117 ms (1,4 s nos 12)
} as const;

export const easing = {
  // "Easing out": arranca rápido e assenta.
  out: [0.16, 1, 0.3, 1],
  standard: [0.2, 0, 0, 1],
  exit: [0.4, 0, 1, 1],
} as const satisfies Record<string, Transition['ease']>;

/** Atraso da abertura do herói (06, "Hero motion": depois de 300 ms). */
export const HERO_DELAY = 0.3;
export const STAGGER = 0.06;

/**
 * Bloco damasco (07, Day entry): se preenche da esquerda para a direita (clip-path, o texto não estica). `custom` = índice do mês, então o ano se
 * preenche mês a mês, da esquerda para a direita.
 */
export const fillVariants: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  shown: (month: number = 0) => ({
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.36, ease: easing.out, delay: HERO_DELAY + month * duration.month },
  }),
};

/** Linha da malha (07): se desenha da esquerda para a direita em 400 ms quando a seção entra. */
export const lineVariants: Variants = {
  hidden: { scaleX: 0 },
  shown: (i: number = 0) => ({
    scaleX: 1,
    transition: { duration: duration.line, ease: easing.out, delay: i * STAGGER },
  }),
};

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: easing.out, delay: i * STAGGER },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: duration.cut, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: STAGGER, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.42, ease: easing.out } },
};
