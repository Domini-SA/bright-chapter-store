import { AnimatePresence, motion } from 'motion/react';
import { useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';

import { duration, easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { AlertIcon, PlusIcon } from './Icons';

// 07: 1440 margem 40 no conteúdo · 1024 margem 32 · 768 margem 24 · 390 margem 16 (a malha vai de borda a borda).
export const container = 'mx-auto w-full max-w-[90rem] px-4 md:px-6 lg:px-8 xl:px-10';

/** Rótulo de seção (Label/Caps). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label', className)}>{children}</p>;
}

/** Título em linhas (o Figma quebra o título de propósito); uma frase só para leitor de tela. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={l} className="block">
          {l}
          {i < lines.length - 1 && <span className="sr-only"> </span>}
        </span>
      ))}
    </>
  );
}

/*
 * FAQ item (07): Closed, Hover, Focus, Open. Pergunta em Platypi, + / − à direita, fio de tinta 22% entre itens.
 * Abre em 240 ms; com reduced-motion, sem transição.
 */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center justify-between gap-6 px-3 py-4 text-left display text-[1.375rem] leading-tight transition-colors duration-(--motion-duration-fast) hover:bg-surface-soft"
        >
          {q}
          <PlusIcon open={open} className="size-6" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: duration.cut, ease: easing.standard }}
          >
            <p className="max-w-[44rem] px-3 pb-5 text-body-m text-text-soft">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqList({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn('border-t border-line', className)}>
      {items.map((it, i) => (
        <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}

/*
 * Field (07): Default, Focus, Filled, Error, Disabled. Rótulo sempre visível, caixa branca com contorno de tinta,
 * foco com anel. Erro em texto ligado ao campo (aria-describedby), com ícone; nunca só a cor.
 */
export function Field({
  label,
  hint,
  error,
  className,
  inputRef,
  ...input
}: {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  inputRef?: Ref<HTMLInputElement>;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={cn('on-light text-ink', className)}>
      <label htmlFor={id} className="block text-label font-bold">
        {label}
      </label>
      <input
        id={id}
        ref={inputRef}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'mt-2 block min-h-12 w-full border bg-surface px-3.5 text-body-m text-ink placeholder:text-text-soft read-only:border-disabled read-only:bg-disabled read-only:text-disabled-text',
          error ? 'border-error bg-error-surface' : 'border-ink',
        )}
        {...input}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-2 flex items-start gap-1.5 text-day text-error">
          <AlertIcon className="mt-0.5 size-4" />
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-2 text-day text-text-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
