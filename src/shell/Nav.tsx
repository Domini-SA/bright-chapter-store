import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { ctaLabel, nav } from '@/shared/content';
import { ButtonLink, CloseIcon, cn, MenuIcon } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

/*
 * Nav (04/07): logo em Platypi e os três destinos (What's inside, Free sample, Buy). "Buy" leva o sublinhado
 * damasco. Celular: "Menu" abre o painel em tinta com os mesmos três, cada um com subtítulo em itálico, e o CTA.
 * Foco vai para o "Close" ao abrir e volta ao "Menu" ao fechar.
 */
export function Nav() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <header className="sticky top-0 z-50 bg-bg">
      <div className="flex min-h-16 items-center justify-between gap-6 border-b border-line-on-bg px-3 md:px-4.5">
        <Link
          href="/"
          className="inline-flex min-h-12 items-center display text-logo"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>
        <nav aria-label="Main" className="max-md:hidden">
          <ul className="flex items-center gap-7">
            {nav.links.map((l, i) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    'inline-flex min-h-12 items-center text-nav font-semibold underline-offset-[7px] hover:underline',
                    i === nav.links.length - 1 && 'underline decoration-primary decoration-2',
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-2 inline-flex min-h-12 items-center gap-2 px-2 text-nav font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenOn(path)}
        >
          {nav.menu}
          <MenuIcon />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg-ink px-4 pb-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.cut, ease: easing.standard }}
          >
            <div className="flex min-h-16 items-center justify-between">
              <span className="display text-logo">{nav.brand}</span>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                className="-mr-2 inline-flex min-h-12 items-center gap-2 px-2 text-nav font-semibold"
              >
                {nav.close}
                <CloseIcon />
              </button>
            </div>
            <motion.ul className="mt-4" variants={cascade} initial="hidden" animate="shown">
              {nav.links.map((l) => (
                <motion.li key={l.href} variants={cascadeItem} className="border-b border-line-on-bg">
                  <Link href={l.href} onClick={close} className="block py-4">
                    <span className="block display text-[1.875rem] leading-tight">{l.label}</span>
                    <span className="month text-day-l">{l.sub}</span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <ButtonLink href="/checkout" onClick={close} className="mt-8 w-full">
              {ctaLabel}
            </ButtonLink>
            <p className="mt-3 text-day-l">{nav.menuNote}</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
