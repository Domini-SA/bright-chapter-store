import { motion, useReducedMotion } from 'motion/react';

import { ctaLabel, hero, heroEntries, MONTHS, PHOTO } from '@/shared/content';
import { ButtonLink, cn, DayEntry, Lines, YearRuler } from '@/shared/design-system';
import { duration, HERO_DELAY } from '@/shared/motion/tokens';

const cell = 'relative border-b border-l border-line-on-bg first:border-l-0';
const monthLabel = 'month text-month';

/** Mês com a malha de dias e as entradas de exemplo (07, Month cell). */
function MonthCell({ index, className, extra }: { index: number; className?: string; extra?: string }) {
  const entries = heroEntries.filter((e) => e.month === index);
  return (
    <div className={cn(cell, 'flex flex-col', className)}>
      <div className="flex items-baseline justify-between px-3 pt-4 pb-3 md:px-4.5">
        <p className={monthLabel}>{MONTHS[index]}</p>
        {extra && <p className="text-day max-lg:hidden">{extra}</p>}
      </div>
      <div aria-hidden className="relative h-[13.5rem] border-t border-line-on-bg day-grid md:h-[14.5rem]">
        {entries.map((e) => (
          <DayEntry
            key={`${e.row}-${e.text}`}
            month={e.month}
            className={cn('leading-tight', e.tall ? 'flex items-center text-day-l' : '')}
            style={{
              left: `${(e.day / 7) * 100}%`,
              width: `${(e.days / 7) * 100}%`,
              top: `calc(${e.row * 20}% + ${e.tall ? 1 : 6}px)`,
              height: e.tall ? 'calc(20% - 2px)' : 'auto',
            }}
          >
            {e.text}
          </DayEntry>
        ))}
      </div>
    </div>
  );
}

/*
 * Herói (05/06): a parede do primeiro ano livre. 12 meses em malha fina de borda a borda; o título ocupa janeiro a
 * março, abril traz o produto e o CTA, a foto do planner ocupa maio a agosto e setembro a dezembro mostram dias já
 * preenchidos como exemplo. Abertura (06 "Hero motion"): depois de 300 ms os blocos damasco se preenchem mês a mês,
 * 117 ms por mês, e a foto entra num corte seco de 240 ms. O título é o LCP: HTML, sem animação. Com reduced-motion
 * tudo já aparece preenchido. ≥ 1024: 4 meses por linha; abaixo, 2 (06, Home mobile).
 */
export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" aria-labelledby="hero-title" className="bg-bg">
      {/* Janeiro a abril: título e oferta */}
      <div className="grid grid-cols-2 lg:grid-cols-4">
        <div className="relative col-span-2 lg:col-span-3">
          {/* Malha de janeiro a março por trás do título, de cima a baixo. */}
          <div aria-hidden className="absolute inset-0 grid grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((m) => (
              <div key={m} className={cn(cell, 'border-b-0 px-3 pt-4 md:px-4.5', m === 2 && 'max-lg:hidden')}>
                <p className={monthLabel}>{MONTHS[m]}</p>
              </div>
            ))}
          </div>
          <div className="relative px-3 pt-13 pb-6 md:px-4.5 lg:pb-10">
            <h1 id="hero-title" className="display text-hero">
              <span className="md:hidden">
                <Lines lines={hero.titleMobile} />
              </span>
              <span className="max-md:hidden">
                <Lines lines={hero.title} />
              </span>
            </h1>
          </div>
        </div>
        <div className={cn(cell, 'col-span-2 border-t-0 px-3 pb-6 max-lg:border-l-0 md:px-4.5 lg:col-span-1 lg:pt-4')}>
          <p aria-hidden className={cn(monthLabel, 'max-lg:hidden')}>
            {MONTHS[3]}
          </p>
          <p className="mt-2 max-w-[22rem] text-body-m">
            <strong className="font-semibold">{hero.intro[0]}</strong>
            <span className="max-md:hidden">{hero.intro[1]}</span>
            <span className="md:hidden">{hero.introShort[1]}</span>
          </p>
          <ButtonLink id="hero-cta" href="/checkout" className="mt-5 w-full">
            {ctaLabel}
          </ButtonLink>
          <p className="mt-3 text-day-l">{hero.note}</p>
        </div>
      </div>

      {/* Maio a agosto: a foto (PROVISÓRIA, 09) */}
      <div className="relative grid h-[24rem] grid-cols-2 overflow-hidden border-t border-line-on-bg md:h-[22rem] lg:h-[21rem] lg:grid-cols-4">
        <motion.picture
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: duration.cut, ease: 'linear', delay: HERO_DELAY + 0.5 }}
        >
          <source media="(max-width: 47.99rem)" srcSet={PHOTO.srcSmall} />
          <img src={PHOTO.src} alt={PHOTO.alt} className="size-full object-cover" fetchPriority="low" />
        </motion.picture>
        {[4, 5, 6, 7].map((m, i) => (
          <div
            key={m}
            className={cn(
              'relative border-l border-line-on-bg px-3 pt-4 first:border-l-0 md:px-4.5',
              i > 0 && 'max-lg:hidden',
            )}
          >
            <p aria-hidden className={monthLabel}>
              <span className="lg:hidden">{hero.photoMonths}</span>
              <span className="max-lg:hidden">{MONTHS[m]}</span>
            </p>
          </div>
        ))}
      </div>

      {/* Setembro a dezembro: dias de exemplo */}
      <p className="sr-only">{hero.entriesText}</p>
      <div className="grid grid-cols-2 border-t border-line-on-bg lg:grid-cols-4">
        {[8, 9, 10, 11].map((m) => (
          <MonthCell
            key={m}
            index={m}
            extra={m === 11 ? hero.sampleEntries : undefined}
            className="max-lg:[&:nth-child(3)]:border-l-0"
          />
        ))}
      </div>
      <YearRuler className="border-b-line-on-bg" />
    </section>
  );
}
