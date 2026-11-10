import { motion } from 'motion/react';

import { legal } from '@/shared/content';
import { Eyebrow, ShortPage } from '@/shared/design-system';
import { cascadeItem } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/** Páginas legais (04: /refunds, /privacy, /terms): folha branca, texto em tinta a partir de 18 px. */
export function LegalPage({ path }: { path: string }) {
  const doc = legal[path]!;
  const others = Object.entries(legal).filter(([p]) => p !== path);
  return (
    <ShortPage stateKey={path} tone="light" className="on-light text-ink">
      <ShortPage.Item>
        <Eyebrow>{doc.eyebrow}</Eyebrow>
      </ShortPage.Item>
      <ShortPage.Item as="h1" className="mt-3 max-w-[48rem] display text-h2">
        {doc.title}
      </ShortPage.Item>
      <ShortPage.Item as="p" className="mt-4 text-day text-text-soft">
        {doc.updated}
      </ShortPage.Item>
      <div className="mt-10 max-w-[44rem]">
        {doc.sections.map((s) => (
          <motion.section key={s.h} variants={cascadeItem} className="border-t border-line py-6">
            <h2 className="display text-h4">{s.h}</h2>
            <p className="mt-2 text-body-m text-text-soft">{s.p}</p>
          </motion.section>
        ))}
      </div>
      <ShortPage.Item className="flex max-w-[44rem] flex-wrap gap-x-8 border-t border-line pt-5">
        {others.map(([p, d]) => (
          <Link
            key={p}
            href={p}
            className="inline-flex min-h-12 items-center font-semibold underline-offset-4 hover:underline"
          >
            {d.eyebrow}
          </Link>
        ))}
      </ShortPage.Item>
    </ShortPage>
  );
}
