import walkImg from '@/assets/photos/forest-walk.jpg';
import { MONTHS_SHORT, photos, theYear, type YearBar } from '@/shared/content';
import type { CSSProperties } from 'react';

import { cn, container, DayEntry, Eyebrow, GridLine, Reveal } from '@/shared/design-system';

const range = (b: YearBar) => `${MONTHS_SHORT[b.from]}–${MONTHS_SHORT[b.from + b.span - 1]}`;

/** Barra da faixa de 12 meses: damasco = para você; tracejado = não é para você. */
function Bar({ bar, className, style }: { bar: YearBar; className?: string; style?: CSSProperties }) {
  if (bar.not) {
    return (
      <span
        className={cn('absolute block border-2 border-dashed border-on-bg px-2 py-2 text-day font-semibold', className)}
        style={style}
      >
        {bar.text}
      </span>
    );
  }
  return (
    <DayEntry trigger="view" month={bar.from * 0.6} className={cn('px-2 py-2.5', className)} style={style}>
      {bar.text}
    </DayEntry>
  );
}

/*
 * The year (06): para quem é, como uma faixa de 12 meses. "For you" em damasco, "not for you" tracejado; como o
 * planner, o ano começa em branco. Desktop: barras na linha do tempo. Celular: duas colunas (para você / não).
 */
export function TheYear() {
  const forYou = theYear.bars.filter((b) => !b.not);
  const notYou = theYear.bars.filter((b) => b.not);
  return (
    <section aria-labelledby="year-title" className="relative bg-bg">
      <GridLine className="absolute inset-x-0 top-0" />
      <div
        className={cn(
          container,
          'grid gap-6 pt-14 pb-12 md:pt-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-16',
        )}
      >
        <div>
          <Reveal>
            <Eyebrow>{theYear.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="year-title" className="mt-4 max-w-[40rem] display text-h2">
            {theYear.title}
          </Reveal>
        </div>
        <div className="max-w-[24rem] lg:pt-6">
          <Reveal as="p" i={2} className="text-body-m">
            {theYear.body}
          </Reveal>
          <Reveal i={3} className="mt-6">
            <img
              src={walkImg}
              alt={photos.walk}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[62%_50%]"
            />
          </Reveal>
        </div>
      </div>

      {/* Desktop: linha do tempo */}
      <div className="relative h-[22rem] border-t border-line-on-bg max-md:hidden">
        <div aria-hidden className="absolute inset-0 grid grid-cols-12">
          {MONTHS_SHORT.map((m) => (
            <span key={m} className="border-l border-line-on-bg px-2.5 pt-3 month text-month first:border-l-0">
              {m}
            </span>
          ))}
        </div>
        <ul className="absolute inset-x-0 top-12">
          {theYear.bars.map((b, i) => (
            <li key={b.text}>
              <Bar
                bar={b}
                style={{ left: `${(b.from / 12) * 100}%`, width: `${(b.span / 12) * 100}%`, top: `${i * 3.85}rem` }}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* Celular: para você / não é para você */}
      <div className="grid grid-cols-2 gap-3 border-t border-line-on-bg px-4 py-6 md:hidden">
        {[forYou, notYou].map((list, c) => (
          <ul key={c} className="flex flex-col gap-3">
            {list.map((b) => (
              <li key={b.text} className="relative">
                <span className="month text-day">{range(b)}</span>
                <Bar bar={b} className="relative mt-1 block" />
              </li>
            ))}
          </ul>
        ))}
      </div>

      <div className="border-t border-line-on-bg">
        <p className={cn(container, 'py-6 text-day-l')}>{theYear.legend}</p>
      </div>
    </section>
  );
}
