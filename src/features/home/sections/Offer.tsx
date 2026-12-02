import { motion, useReducedMotion } from 'motion/react';

import { monthCells } from '@/shared/calendar';
import glassesImg from '@/assets/photos/glasses-book.jpg';
import notebookImg from '@/assets/photos/grid-notebook.jpg';
import tabletImg from '@/assets/photos/tablet-stylus.jpg';
import { buy, ctaLabel, DISCLAIMER, faq, photos, PRICE, sample } from '@/shared/content';
import {
  ButtonLink,
  cn,
  container,
  DayEntry,
  DownloadIcon,
  Eyebrow,
  FaqList,
  PriceTag,
  Reveal,
} from '@/shared/design-system';
import { easing } from '@/shared/motion/tokens';

/*
 * Free sample (06): abril em damasco, com o calendário do mês e quatro entradas em branco; o PDF de abril baixa
 * direto, sem e-mail. O calendário é desenho; a versão em texto fica para o leitor de tela.
 */
export function Sample() {
  const cells = monthCells(sample.firstWeekday, sample.days);
  return (
    <section id="sample" aria-labelledby="sample-title" className="on-light scroll-mt-16 bg-primary text-ink">
      <div className={cn(container, 'grid gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16')}>
        <div className="max-lg:order-2">
          <p aria-hidden className="month text-month-big font-semibold">
            {sample.month}
          </p>
          <p className="sr-only">{sample.calendarText}</p>
          <div aria-hidden className="mt-2 max-w-[36rem]">
            <div className="grid grid-cols-7">
              {sample.weekdays.map((d, i) => (
                <span key={i} className="px-2 pb-1.5 month text-month">
                  {d}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 border-t border-l border-line">
              {cells.map((d, i) => (
                <div key={i} className="relative h-14 border-r border-b border-line px-1.5 pt-1 text-day md:h-16">
                  {d}
                  {d && sample.entries[d] && (
                    <DayEntry
                      trigger="view"
                      tone="white"
                      month={d * 0.12}
                      className="right-1 bottom-1.5 left-1 truncate"
                    >
                      {sample.entries[d]}
                    </DayEntry>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:pt-16">
          <Reveal>
            <Eyebrow>{sample.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="sample-title" className="mt-4 display text-h2">
            {sample.title}
          </Reveal>
          <Reveal as="p" i={2} className="mt-5 max-w-[28rem] text-body-m">
            {sample.body}
          </Reveal>
          <Reveal i={3} className="mt-8">
            <ButtonLink href={sample.file} download variant="quiet" className="max-sm:w-full">
              <DownloadIcon />
              {sample.cta}
            </ButtonLink>
            <p className="mt-3 text-day">{sample.meta}</p>
          </Reveal>
          <Reveal i={4} className="mt-10 max-w-[28rem]">
            <img
              src={notebookImg}
              alt={photos.notebook}
              width={1024}
              height={654}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/*
 * Buy (06): em tinta. Price tag Large (o preço é um bloco damasco, como um dia marcado), o que inclui, o CTA e a régua
 * de 14 dias do reembolso, que se preenche da esquerda para a direita quando entra na tela.
 */
export function Buy() {
  const reduce = useReducedMotion();
  return (
    <section id="buy" aria-labelledby="buy-title" className="scroll-mt-16 bg-bg-ink">
      <div className={cn(container, 'pt-14 pb-12 md:pt-20')}>
        <Reveal>
          <Eyebrow>{buy.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal as="h2" i={1} id="buy-title" className="mt-4 display text-h2">
          {buy.title}
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:gap-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)_minmax(0,24rem)]">
          <Reveal>
            <PriceTag label={buy.tagLabel} price={PRICE} note={buy.tagNote} />
          </Reveal>
          <Reveal i={1}>
            <p className="max-w-[32rem] text-body-m">{buy.body}</p>
            <ButtonLink href="/checkout" className="mt-8 max-sm:w-full">
              {ctaLabel}
            </ButtonLink>
            <p className="mt-4 text-day-l">{buy.note}</p>
          </Reveal>
          <Reveal i={2} className="md:col-span-2 lg:col-span-1">
            <img
              src={tabletImg}
              alt={photos.tablet}
              width={1024}
              height={681}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover object-[60%_40%] md:max-lg:aspect-[21/9] lg:aspect-[4/3]"
            />
          </Reveal>
        </div>
      </div>
      <div className="border-t border-line-on-bg">
        <div
          className={cn(
            container,
            'grid gap-8 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-center md:gap-16',
          )}
        >
          <div>
            <h3 className="display text-h3">{buy.refundTitle}</h3>
            <p className="mt-2 max-w-[28rem] text-body-m">{buy.refundBody}</p>
          </div>
          <div role="img" aria-label={buy.rulerLabel}>
            <div className="relative h-6 border-x border-on-bg">
              <div className="absolute inset-x-0 top-1/2 flex justify-between">
                {Array.from({ length: 14 }, (_, i) => (
                  <span key={i} aria-hidden className={cn('-mt-2 h-4 w-px bg-on-bg', i === 6 && '-mt-3 h-6')} />
                ))}
              </div>
              <motion.span
                aria-hidden
                className="absolute inset-x-0 top-1/2 block h-1.5 origin-left -translate-y-1/2 bg-primary"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: easing.out }}
              />
            </div>
            <div aria-hidden className="mt-3 flex justify-between month text-month">
              {buy.ruler.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
          </div>
        </div>
        <p className={cn(container, 'pb-10 text-day')}>{DISCLAIMER}</p>
      </div>
    </section>
  );
}

/** FAQ (06): folha branca, perguntas em Platypi, uma aberta por vez. */
export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="on-light bg-surface text-ink">
      <div className={cn(container, 'grid gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12')}>
        <div>
          <Reveal>
            <Eyebrow>{faq.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="faq-title" className="mt-4 display text-h2">
            {faq.title}
          </Reveal>
          <Reveal as="p" i={2} className="mt-4 max-w-[18rem] text-body-m text-text-soft">
            {faq.note}
          </Reveal>
          <Reveal i={3} className="mt-8 max-w-[18rem]">
            <img
              src={glassesImg}
              alt={photos.glasses}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[60%_50%]"
            />
          </Reveal>
        </div>
        <Reveal>
          <FaqList items={faq.items} />
        </Reveal>
      </div>
    </section>
  );
}
