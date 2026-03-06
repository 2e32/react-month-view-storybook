import { Phase, type IdleSelection, type PickingSelection, type Selection } from './types';

const getPhase = (selection: Selection) => selection.phase;

export const isIdle = (selection: Selection): selection is IdleSelection => {
  return getPhase(selection) === Phase.IDLE;
};

export const isPicking = (selection: Selection): selection is PickingSelection => {
  return getPhase(selection) === Phase.PICKING;
};

export const createIdle = (): IdleSelection => ({ phase: Phase.IDLE });

export const createPicking = (fields: Omit<PickingSelection, 'phase'>): PickingSelection => ({
  ...fields,
  phase: Phase.PICKING,
});

/** Сортирует месяцы по порядку их появления в options.

options: [1, 8, 3]

✅ порядок значений в value как в options
value: [1, 8, 3]
start = 1, end = 3

✅ Визуально в опциях начало и конец диапазона отмечены верно
1 и 3 - отмечены как границы, 8 - как промежуточный

❌ value не в том порядке как опции
value: [8, 3, 1]
start = 8, end = 1

❌ Визуальная подсветка в опциях начала и конца диапазона неверна
1 и 8 - отмечены как границы, 3 - как промежуточный
 */
export const normalizeValue = (months: number[], options: number[]): number[] =>
  months.toSorted((a, b) => options.indexOf(a) - options.indexOf(b));

export const getRangeBounds = (months: number[]): [number | null, number | null] =>
  months.length === 0 ? [null, null] : [months[0], months[months.length - 1]];

export const computeRange = (options: number[], start: number, end: number): number[] => {
  const startIndex = options.indexOf(start);
  const endIndex = options.indexOf(end);

  if (startIndex === -1 || endIndex === -1) return [];

  const [from, to] = startIndex <= endIndex ? [startIndex, endIndex] : [endIndex, startIndex];

  return options.slice(from, to + 1);
};
