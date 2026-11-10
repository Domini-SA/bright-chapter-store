import { motion } from 'motion/react';

import { notFound } from '@/shared/content';
import { ButtonLink, cn } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

import { nearest } from './nearest';

/*
 * 404 (06): a malha de fevereiro e março com um dia tracejado que não existe, "February 30 · 404". "This page isn't
 * on the calendar." Sem culpa para quem caiu aqui: volta à home ou aos arquivos. O status 404 real vem do nginx.
 */
export function NotFoundPage() {
  const path = usePathname();
  const near = nearest(path, Object.keys(notFound.routes));
  return (
    <main id="content" className="min-h-[calc(100svh-4rem)] border-t border-line-on-bg bg-bg">
      <div className="grid min-h-[34rem] lg:grid-cols-4">
        <div className="border-line-on-bg px-4 pt-4 md:px-6 lg:border-r">
          <p aria-hidden className="month text-month">
            {notFound.months[0]}
          </p>
          <div aria-hidden className="mt-4 inline-block border-2 border-dashed border-on-bg px-4 py-3">
            <p className="display text-h4">{notFound.fakeDay}</p>
            <p className="month text-month">{notFound.code}</p>
          </div>
        </div>
        <div className="border-line-on-bg px-4 pt-4 max-lg:hidden lg:border-r">
          <p aria-hidden className="month text-month">
            {notFound.months[1]}
          </p>
        </div>
        <motion.div
          variants={cascade}
          initial="hidden"
          animate="shown"
          className={cn('px-4 py-10 md:px-6 lg:col-span-2 lg:px-10 lg:pt-16')}
        >
          <motion.h1 variants={cascadeItem} className="max-w-[34rem] display text-h2">
            {notFound.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[30rem] text-body-m">
            {notFound.body}
          </motion.p>
          {near && near !== '/' && (
            <motion.p variants={cascadeItem} className="mt-3 text-body-m">
              {notFound.nearest(near)[0]}{' '}
              <Link href={near} className="font-semibold underline underline-offset-4">
                {notFound.nearest(near)[1]}
              </Link>
              {notFound.nearest(near)[2]}
            </motion.p>
          )}
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col items-start gap-3">
            <ButtonLink href="/">{notFound.home}</ButtonLink>
            <ButtonLink href="/access" variant="secondary">
              {notFound.files}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
