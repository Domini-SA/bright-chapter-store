import { motion, useReducedMotion } from 'motion/react';

import { PHOTO, sample, thanks } from '@/shared/content';
import { ButtonLink, cn, container, DayEntry, DownloadIcon, Lines } from '@/shared/design-system';
import { cascade, cascadeItem, duration, HERO_DELAY } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

/*
 * /thanks (06): mês de novembro marcado como "Today", com duas entradas se preenchendo; título, foto do produto
 * (PROVISÓRIA, 09) e os dois downloads. Sem ?ref= não confirma nada. Os PDFs de verdade vêm do link assinado da
 * biblioteca; aqui o download aponta para a amostra até o servidor entregar os arquivos.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref');
  const reduce = useReducedMotion();

  if (!ref) {
    return (
      <main id="content" className="min-h-[calc(100svh-4rem)] border-t border-line-on-bg bg-bg">
        <motion.div variants={cascade} initial="hidden" animate="shown" className={cn(container, 'py-14 md:py-20')}>
          <motion.p variants={cascadeItem} className="month text-month">
            {thanks.none.month}
          </motion.p>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
            <Lines lines={thanks.none.title} />
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[34rem] text-body-m">
            {thanks.none.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/access">{thanks.none.library}</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              {thanks.none.home}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </main>
    );
  }

  return (
    <main id="content" className="border-t border-line-on-bg bg-bg">
      <div className="grid lg:grid-cols-4">
        <div className="border-line-on-bg px-4 pt-4 pb-8 md:px-6 lg:col-span-2 lg:border-r lg:px-8 xl:px-10">
          <p className="month text-month">{thanks.month}</p>
          <h1 className="mt-3 display text-h2">
            <Lines lines={thanks.title} />
          </h1>
        </div>
        <p className="border-line-on-bg px-4 pb-8 text-body-m md:px-6 lg:border-r lg:px-6 lg:pt-12">{thanks.body}</p>
        <div aria-hidden className="relative min-h-40 border-line-on-bg px-4 pt-4 max-lg:hidden">
          <p className="month text-month">{thanks.today}</p>
          {thanks.todayEntries.map((t, i) => (
            <DayEntry key={t} month={i * 2} className="right-4 left-4" style={{ top: `${3.5 + i * 3}rem` }}>
              {t}
            </DayEntry>
          ))}
          <p className="absolute bottom-3 left-4 text-day">{thanks.thisMonth}</p>
        </div>
      </div>
      <motion.img
        src={PHOTO.src}
        alt={PHOTO.alt}
        className="h-56 w-full border-y border-line-on-bg object-cover md:h-72"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: duration.cut, ease: 'linear', delay: HERO_DELAY }}
      />
      <div className={cn(container, 'py-8')}>
        <h2 className="month text-month">{thanks.download}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <ButtonLink href={sample.file} download className="w-full">
            <DownloadIcon />
            {thanks.guide}
          </ButtonLink>
          <ButtonLink href={sample.file} download className="w-full">
            <DownloadIcon />
            {thanks.planner}
          </ButtonLink>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <p className="text-day-l">{thanks.printNote}</p>
          <ButtonLink href="/access" variant="secondary" className="md:justify-self-start">
            {thanks.library}
          </ButtonLink>
        </div>
      </div>
      <p className={cn(container, 'border-t border-line-on-bg py-5 text-day')}>{thanks.help}</p>
    </main>
  );
}
