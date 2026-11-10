import { BRAND, CONTACT, footer } from '@/shared/content';
import { cn, container, YearRuler } from '@/shared/design-system';
import { Link } from '@/shared/router';

/** Rodapé (07): régua de anos no topo, marca, links e o aviso de que não é conselho financeiro. */
export function Footer() {
  const link = 'inline-flex min-h-11 items-center text-body-m font-semibold underline-offset-4 hover:underline';
  return (
    <footer className="bg-bg">
      <YearRuler />
      <div className={cn(container, 'pt-10 pb-28 md:pb-10')}>
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.6fr)_minmax(0,1fr)] md:gap-10">
          <div>
            <p className="display text-logo">{BRAND}</p>
            <p className="mt-3 max-w-[22rem] text-body-m">{footer.tagline}</p>
          </div>
          {footer.links.map((group, g) => (
            <ul key={g}>
              {group.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
              {g === 1 && (
                <li>
                  <a href={`mailto:${CONTACT}`} className={link}>
                    {CONTACT}
                  </a>
                </li>
              )}
            </ul>
          ))}
        </div>
        <p className="mt-10 max-w-[64rem] text-day">{footer.legal}</p>
      </div>
    </footer>
  );
}
