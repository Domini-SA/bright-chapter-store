import { motion, useReducedMotion } from 'motion/react';

import { partShare } from '@/shared/calendar';
import { GUIDE_PAGES, inside } from '@/shared/content';
import { cn, container, Eyebrow, Reveal } from '@/shared/design-system';
import { easing, STAGGER } from '@/shared/motion/tokens';

type PieceId = (typeof inside.pieces)[number]['id'];

const sheet = 'border border-line bg-surface shadow-[0_2px_6px_rgb(0_58_68/0.12)]';

/** Miniatura de cada peça do planner, desenhada em CSS: grade névoa, dias damasco. */
function Thumb({ id }: { id: PieceId }) {
  const cells = (n: number, filled: number[], cls = 'aspect-square') =>
    Array.from({ length: n }, (_, i) => (
      <span key={i} className={cn(cls, filled.includes(i) ? 'bg-primary' : 'bg-disabled/60')} />
    ));
  switch (id) {
    case 'wall':
      return <div className={cn(sheet, 'grid w-40 grid-cols-4 gap-1 p-2')}>{cells(12, [0, 6])}</div>;
    case 'months':
      return (
        <div className="flex gap-1">
          {[[9, 18], [22]].map((f, k) => (
            <div key={k} className={cn(sheet, 'w-40 p-1.5')}>
              <p className="h-4 text-[0.6875rem] font-semibold text-ink">{k === 0 ? inside.monthHead : ''}</p>
              <div className="grid grid-cols-7 gap-px">{cells(35, f)}</div>
            </div>
          ))}
        </div>
      );
    case 'budget':
      return (
        <div className={cn(sheet, 'w-32 px-2 pt-2 pb-3')}>
          <p className="text-center text-[0.6875rem] font-semibold text-ink">{inside.budgetHead}</p>
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="mt-2.5 block h-px bg-line" />
          ))}
        </div>
      );
    case 'firsts':
      return (
        <div className={cn(sheet, 'w-32 space-y-1.5 p-2.5')}>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="size-2 bg-disabled" />
              <span className="h-px flex-1 bg-line" />
            </span>
          ))}
        </div>
      );
    case 'map':
      return (
        <div className={cn(sheet, 'relative h-28 w-44 overflow-hidden')}>
          <span className="absolute inset-y-0 left-[30%] w-1.5 bg-disabled" />
          <span className="absolute inset-y-0 left-[70%] w-1.5 bg-disabled" />
          <span className="absolute inset-x-0 top-[35%] h-1.5 bg-disabled" />
          <span className="absolute inset-x-0 top-[75%] h-1.5 bg-disabled" />
          {[
            [15, 20],
            [50, 50],
            [85, 15],
            [12, 85],
            [65, 85],
          ].map(([x, y]) => (
            <span
              key={`${x}${y}`}
              className="absolute size-2.5 rounded-full bg-primary"
              style={{ left: `${x}%`, top: `${y}%` }}
            />
          ))}
        </div>
      );
    case 'weeks':
      return (
        <div className={cn(sheet, 'relative grid h-28 w-56 grid-cols-7')}>
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className="border-l border-line first:border-l-0" />
          ))}
          <span className="absolute inset-x-0 top-1/3 h-px bg-line" />
          <span className="absolute inset-x-0 top-2/3 h-px bg-line" />
          {[
            [0, 6],
            [5, 6],
            [3, 40],
            [1, 72],
          ].map(([d, t]) => (
            <span
              key={`${d}${t}`}
              className="absolute h-2 w-[12%] bg-primary"
              style={{ left: `${(d! / 7) * 100 + 1}%`, top: `${t}%` }}
            />
          ))}
        </div>
      );
  }
}

/*
 * What's inside (06): régua das 96 páginas do guia, com Content row proporcional (largura = páginas da parte), e as
 * peças do planner na malha, somando 92. Fundo névoa, texto em tinta. A régua se desenha da esquerda para a direita.
 */
export function Inside() {
  const reduce = useReducedMotion();
  return (
    <section id="inside" aria-labelledby="inside-title" className="on-light scroll-mt-16 bg-surface-soft text-ink">
      <div
        className={cn(
          container,
          'grid gap-6 pt-14 pb-10 md:pt-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16',
        )}
      >
        <div>
          <Reveal>
            <Eyebrow>{inside.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="inside-title" className="mt-4 display text-h2">
            {inside.title}
          </Reveal>
        </div>
        <Reveal as="p" i={2} className="max-w-[22rem] text-body-m lg:pt-6">
          {inside.body}
        </Reveal>
      </div>

      <div className={container}>
        <Reveal as="h3" className="display text-h3">
          {inside.guideTitle}
        </Reveal>
        <motion.ol
          className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 md:flex md:gap-2"
          initial={reduce ? false : 'hidden'}
          whileInView="shown"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: STAGGER * 2 } } }}
        >
          {inside.parts.map((p) => (
            <li key={p.name} className="group min-w-0" style={{ flexBasis: `${partShare(p.pages, GUIDE_PAGES)}%` }}>
              <p className="month text-month">{inside.pagesLabel(p.pages[0], p.pages[1])}</p>
              <motion.span
                aria-hidden
                className="mt-1 block h-2.5 origin-left bg-ink transition-colors group-hover:bg-primary"
                variants={{
                  hidden: { scaleX: 0 },
                  shown: { scaleX: 1, transition: { duration: 0.4, ease: easing.out } },
                }}
              />
              <h4 className="mt-3 display text-h4 font-medium">{p.name}</h4>
              <p className="mt-1 text-day-l text-text-soft">{p.note}</p>
            </li>
          ))}
        </motion.ol>
        <p className="mt-8 max-w-[44rem] text-day text-text-soft">{inside.partsNote}</p>

        <Reveal as="h3" className="mt-12 display text-h3">
          {inside.plannerTitle}
        </Reveal>
      </div>
      <ul className="mt-6 grid border-t border-line md:grid-cols-2 lg:grid-cols-4">
        {inside.pieces.map((p) => (
          <li
            key={p.id}
            className={cn(
              'flex flex-col gap-5 border-b border-line p-5 md:border-r lg:p-6',
              p.id === 'months' && 'lg:col-span-2',
              p.id === 'weeks' && 'lg:col-span-2',
            )}
          >
            <div className="flex flex-1 items-start gap-6">
              <Thumb id={p.id} />
              {p.id === 'weeks' && <p className="max-w-[12rem] text-day-l max-xl:hidden">{inside.weeksNote}</p>}
            </div>
            <p>
              <span className="block display text-h4 font-medium">{p.name}</span>
              <span className="month text-day-l">{p.count}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
