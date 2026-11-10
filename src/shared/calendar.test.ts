import { readFileSync } from 'node:fs';

import { monthCells, partShare } from './calendar';
import { GUIDE_PAGES, inside, PRICE_VALUE, sample } from './content';

describe('calendário', () => {
  it('monta abril começando na quinta, em semanas completas', () => {
    const cells = monthCells(sample.firstWeekday, sample.days);
    expect(cells.slice(0, 4)).toEqual([null, null, null, 1]);
    expect(cells.length % 7).toBe(0);
    expect(cells.filter(Boolean)).toHaveLength(30);
  });

  it('as seis partes do guia somam as 96 páginas, sem buraco', () => {
    const shares = inside.parts.map((p) => partShare(p.pages, GUIDE_PAGES));
    expect(shares.reduce((a, b) => a + b, 0)).toBeCloseTo(100);
    inside.parts.slice(1).forEach((p, i) => expect(p.pages[0]).toBe(inside.parts[i]!.pages[1] + 1));
  });

  it('tem o mesmo preço que o servidor de checkout (PRICES)', () => {
    const src = readFileSync(new URL('../../server/checkout.mjs', import.meta.url), 'utf8');
    expect(/'first-free-year': (\d+)/.exec(src)?.[1]).toBe(String(PRICE_VALUE));
  });
});
