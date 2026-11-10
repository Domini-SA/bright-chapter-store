import { motion, useReducedMotion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';

import { yearRuler } from '@/shared/content';
import { fillVariants, lineVariants } from '@/shared/motion/tokens';

import { cn } from '../cn';

/*
 * Day entry (07, assinatura): bloco damasco com texto em tinta (7,59:1). Preenche da esquerda para a direita (recorte,
 * sem esticar o texto); no herói o `month` escalona o preenchimento mês a mês. O texto está no DOM desde o início.
 * Com reduced-motion, já preenchido.
 */
export function DayEntry({
  children,
  month = 0,
  trigger = 'mount',
  tone = 'apricot',
  className,
  style,
}: {
  children: ReactNode;
  month?: number;
  trigger?: 'mount' | 'view';
  tone?: 'apricot' | 'white';
  className?: string;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  const play = reduce
    ? { initial: false as const, animate: 'shown' }
    : trigger === 'mount'
      ? { initial: 'hidden', animate: 'shown' }
      : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, margin: '0px 0px -10% 0px' } };
  return (
    <motion.span
      className={cn(
        'absolute block px-1.5 py-1 text-day font-semibold text-on-primary',
        tone === 'apricot' ? 'bg-primary' : 'bg-surface',
        className,
      )}
      style={style}
      variants={fillVariants}
      custom={month}
      {...play}
    >
      {children}
    </motion.span>
  );
}

/** Linha da malha que se desenha (07): da esquerda para a direita em 400 ms, quando a seção entra. */
export function GridLine({ className, i = 0 }: { className?: string; i?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={cn('block h-px origin-left bg-line-on-bg', className)}
      variants={lineVariants}
      custom={i}
      initial={reduce ? false : 'hidden'}
      whileInView="shown"
      viewport={{ once: true }}
    />
  );
}

/**
 * Year ruler (07, assinatura): régua fina de anos (1, 3, 5, 10) que continua a malha. O trecho do "Year 1" é marcado
 * em damasco. No mobile a régua encolhe para "Year 1 · 3 · 5 · 10".
 */
export function YearRuler({ className }: { className?: string }) {
  return (
    <div role="img" aria-label={yearRuler.label} className={cn('relative border-b border-on-bg', className)}>
      <div className="grid grid-cols-4">
        {yearRuler.marks.map((m, i) => (
          <span key={m} aria-hidden className="relative flex h-10 items-end pb-1.5 pl-4 month text-month max-md:pl-2">
            <span className="absolute bottom-0 left-0 h-3 w-px bg-on-bg" />
            <span className="max-md:hidden">{m}</span>
            <span className="md:hidden">{yearRuler.short[i]}</span>
          </span>
        ))}
      </div>
      <span aria-hidden className="absolute -bottom-px left-0 block h-[3px] w-[8%] bg-primary" />
    </div>
  );
}

/** Price tag (07): o preço é um bloco damasco, como um dia marcado no calendário. Large e Compact. */
export function PriceTag({
  label,
  price,
  note,
  compact = false,
  className,
}: {
  label?: string;
  price: string;
  note?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'bg-primary text-on-primary',
        compact ? 'inline-flex items-baseline gap-2 px-3 py-1.5' : 'p-6 md:p-7',
        className,
      )}
    >
      {label && <p className="label">{label}</p>}
      <p className={cn('display', compact ? 'text-[1.75rem] leading-none' : 'mt-2 text-price-l')}>{price}</p>
      {note && <p className={cn(compact ? 'text-day' : 'mt-2 max-w-[16rem] text-body-m')}>{note}</p>}
    </div>
  );
}
