/** Células de um mês para a grade segunda→domingo: `null` antes do dia 1 e depois do último. */
export function monthCells(firstWeekday: number, days: number) {
  const cells: (number | null)[] = Array.from({ length: firstWeekday }, () => null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);
  return cells;
}

/** Largura proporcional de uma parte do guia na régua de páginas (07, Content row): páginas da parte ÷ total. */
export const partShare = ([a, b]: [number, number], total: number) => ((b - a + 1) / total) * 100;
