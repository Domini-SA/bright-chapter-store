import coffeeImg from '@/assets/photos/morning-coffee.jpg';
import { photos, week } from '@/shared/content';
import { cn, container, DayEntry, Eyebrow, GridLine, Reveal } from '@/shared/design-system';

/*
 * The week (06): a folha semanal em tamanho quase real, na malha. Manhã, tarde e noite; os blocos damasco se
 * preenchem dia a dia quando a folha entra na tela. No celular a folha mostra quinta a sábado (06, Home mobile).
 * A tabela é texto real: o leitor de tela lê dia, período e entrada.
 */
export function Week() {
  const mobileDays = [3, 4, 5];
  return (
    <section aria-labelledby="week-title" className="relative bg-bg">
      <GridLine className="absolute inset-x-0 top-0" />
      <div
        className={cn(
          container,
          'grid gap-8 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-0 lg:px-0',
        )}
      >
        <div className="flex flex-col lg:border-r lg:border-line-on-bg lg:px-8 xl:px-10">
          <Reveal>
            <Eyebrow>{week.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal as="h2" i={1} id="week-title" className="mt-4 display text-h2">
            {week.title}
          </Reveal>
          <Reveal as="p" i={2} className="mt-5 max-w-[22rem] text-body-m">
            {week.body}
          </Reveal>
          <Reveal i={3} className="mt-6 max-w-[22rem]">
            <img
              src={coffeeImg}
              alt={photos.coffee}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[45%_50%]"
            />
          </Reveal>
          <p className="mt-auto pt-8 text-day max-lg:hidden">{week.note}</p>
        </div>

        <Reveal className="on-light bg-surface p-4 text-ink md:p-6 lg:mx-8 xl:mx-10">
          <table className="w-full table-fixed border-collapse">
            <caption className="pb-4 text-left">
              <span className="sr-only">{week.sheetLabel}</span>
              <span aria-hidden className="display text-h3">
                {week.sheetTitle}
              </span>{' '}
              <span aria-hidden className="ml-2 month text-month">
                {week.sheetDates}
              </span>
            </caption>
            <thead>
              <tr>
                <td className="w-[5.5rem] md:w-24" />
                {week.days.map((d, i) => (
                  <th
                    key={d}
                    scope="col"
                    className={cn(
                      'border-l border-line px-2 pb-2 text-left month text-month font-medium',
                      !mobileDays.includes(i) && 'max-md:hidden',
                    )}
                  >
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {week.parts.map((part, p) => (
                <tr key={part} className="border-t border-line">
                  <th scope="row" className="h-36 px-1 pt-3 text-left align-top month text-month font-medium md:h-44">
                    {part}
                  </th>
                  {week.days.map((d, i) => {
                    const entry = week.entries.find((e) => e.day === i && e.part === p);
                    return (
                      <td
                        key={d}
                        className={cn(
                          'relative border-l border-line align-top',
                          !mobileDays.includes(i) && 'max-md:hidden',
                        )}
                      >
                        {entry && (
                          <DayEntry
                            trigger="view"
                            month={i * 0.7 + p * 0.3}
                            className="top-3 right-1.5 left-1.5 truncate"
                          >
                            {entry.text}
                          </DayEntry>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-day text-text-soft md:hidden">{week.mobileNote}</p>
        </Reveal>
        <p className="text-day lg:hidden">{week.note}</p>
      </div>
    </section>
  );
}
