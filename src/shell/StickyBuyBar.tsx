import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Sticky buy bar (07, só abaixo de 768): petróleo-fundo (#006A7B, branco 6,27:1), 88 px com alvo de 56. Aparece quando o
 * CTA do herói sai por cima da tela e some sobre a seção de compra e o rodapé. Safe-area do iOS somada embaixo.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const cta = document.querySelector('#hero-cta');
    const hiders = [...document.querySelectorAll('#buy, footer')];
    let passed = false;
    const covering = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === cta) passed = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) covering.add(e.target);
        else covering.delete(e.target);
      });
      setShow(passed && covering.size === 0);
    });
    [cta, ...hiders].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line-on-bg bg-bg-deep md:hidden"
          initial={{ y: 96 }}
          animate={{ y: 0 }}
          exit={{ y: 96 }}
          transition={{ duration: duration.cut, ease: easing.out }}
        >
          <div className="flex min-h-[5.5rem] items-center justify-between gap-4 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <p className="leading-tight">
              <span className="block text-body-m font-semibold">{stickyBar.title}</span>
              <span className="mt-1 block text-day">{stickyBar.meta}</span>
            </p>
            <ButtonLink href="/checkout" className="shrink-0 px-6">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
