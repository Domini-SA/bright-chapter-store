import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { BRAND, checkout, PRICE_CENTS, PRODUCT_SLUG } from '@/shared/content';
import { AlertIcon, BackIcon, Button, ButtonLink, cn, container, LockIcon, PlusIcon } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/** Miniatura do pacote no resumo (06): a parede do ano em névoa com dois dias damasco. */
function YearThumb() {
  return (
    <span aria-hidden className="grid w-14 shrink-0 grid-cols-4 gap-0.5 bg-bg p-1">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className={cn('aspect-square', i === 0 || i === 6 ? 'bg-primary' : 'bg-surface-soft')} />
      ))}
    </span>
  );
}

/*
 * Checkout 2thx (06, 7 estados): barra branca "Secure checkout by 2thx", resumo do pedido à esquerda e o cartão
 * branco à direita, sobre névoa. O cartão é digitado na página hospedada da 2thx, então aqui ficam: inicial ·
 * processando ("One moment…", sem clique duplo) · recusado (?payment=declined) · falha de rede ("Try again" +
 * "Check my library first"). Sucesso = /thanks?ref=… Abaixo de 768 o resumo vira faixa recolhível.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [open, setOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, PRODUCT_SLUG);
    try {
      window.location.assign(await startCheckout(PRODUCT_SLUG, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <div className="on-light min-h-svh bg-surface-soft text-ink">
      <header className="bg-surface">
        <div className={cn(container, 'flex min-h-16 items-center justify-between gap-4')}>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 display text-[1.25rem] whitespace-nowrap md:text-[1.375rem]"
            aria-label={checkout.back}
          >
            <BackIcon className="size-4 md:hidden" />
            {BRAND}
          </Link>
          <p className="flex items-center gap-1.5 text-day">
            <LockIcon className="size-4" />
            {checkout.secure}
          </p>
        </div>
      </header>

      <main
        id="content"
        className={cn(container, 'grid gap-6 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:gap-12 md:py-14')}
      >
        <div>
          <button
            type="button"
            className="flex min-h-12 w-full items-center justify-between gap-4 text-left font-semibold md:hidden"
            aria-expanded={open}
            aria-controls="order-summary"
            onClick={() => setOpen((o) => !o)}
          >
            {checkout.summaryToggle}
            <PlusIcon open={open} />
          </button>
          <div id="order-summary" className={cn('md:block md:max-w-[26rem] md:pt-4', !open && 'hidden')}>
            <p className="label">{checkout.order}</p>
            <div className="mt-3 flex items-center gap-4">
              <YearThumb />
              <div>
                <h1 className="display text-h4">{checkout.product}</h1>
                <p className="text-day text-text-soft">{checkout.productMeta}</p>
              </div>
            </div>
            <div className="mt-6 flex items-baseline justify-between border-t border-line pt-4">
              <p className="font-semibold">{checkout.total}</p>
              <p className="display text-h3">{PRICE_CENTS}</p>
            </div>
            <p className="mt-3 text-day text-text-soft">{checkout.note}</p>
          </div>
        </div>

        <motion.div className="bg-surface p-6 md:p-8" variants={cascade} initial="hidden" animate="shown">
          <motion.h2 variants={cascadeItem} className="display text-h3">
            {checkout.title}
          </motion.h2>
          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: duration.cut, ease: easing.standard }}
              >
                <div className="mt-5 flex gap-3 bg-error-surface p-4 text-error">
                  <AlertIcon className="mt-0.5" />
                  <div className="text-day-l">
                    <p className="font-semibold">{alert.title}</p>
                    <p className="mt-1">{alert.body}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <motion.p variants={cascadeItem} className="mt-5 text-body-m text-text-soft">
            {checkout.body}
          </motion.p>
          <motion.div variants={cascadeItem}>
            <Button onClick={pay} loading={busy} className="mt-7 w-full">
              <span role={busy ? 'status' : undefined}>
                {busy ? checkout.processing : state === 'idle' ? checkout.pay : checkout.retry}
              </span>
            </Button>
            {busy && <p className="mt-3 text-day text-success">{checkout.processingNote}</p>}
            {state === 'network' && (
              <ButtonLink href="/access" variant="quiet" className="mt-3 w-full">
                {checkout.checkLibrary}
              </ButtonLink>
            )}
          </motion.div>
          <motion.p variants={cascadeItem} className="mt-5 text-day text-text-soft">
            {checkout.footnote}
          </motion.p>
        </motion.div>
      </main>
    </div>
  );
}
