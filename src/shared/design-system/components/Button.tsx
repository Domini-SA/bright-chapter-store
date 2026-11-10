import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';
import { Spinner } from './Icons';

/*
 * Button (07): Primary (damasco com tinta, o único botão cheio) · Secondary (contorno branco no petróleo) · Quiet
 * (branco com contorno de tinta, ações secundárias no claro). Cantos retos. Hover em 120 ms escurece o damasco;
 * pressionado escurece mais, sem escala. Loading: "One moment…" com a meia-volta girando.
 */
export type Variant = 'primary' | 'secondary' | 'quiet';

const base =
  'inline-flex min-h-14 items-center justify-center gap-2.5 px-7 text-center font-sans text-button font-bold select-none transition-colors duration-(--motion-duration-fast) aria-disabled:pointer-events-none disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled disabled:text-disabled-text',
  secondary:
    'border-2 border-on-bg text-on-bg hover:bg-bg-deep active:bg-bg-ink disabled:border-disabled disabled:text-disabled',
  quiet:
    'on-light border-2 border-ink bg-surface text-ink hover:bg-surface-soft active:bg-disabled disabled:border-disabled disabled:text-disabled-text',
};

type Common = { variant?: Variant; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, variants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  className,
  href,
  children,
  ...rest
}: Common & { href: string; id?: string; download?: boolean | string; onClick?: () => void }) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}
