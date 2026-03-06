import type { MonthViewProps } from '@2e32/react-month-view';

interface RangeMonthViewProps extends Omit<
  MonthViewProps,
  'value' | 'allowDeselect' | 'onSelect' | 'onDeselect' | 'onChange'
> {
  value?: number[];
  onSelect?: (months: number[]) => void;
  onChange?: (months: number[]) => void;
}

export enum Phase {
  IDLE = 'idle',
  PICKING = 'picking',
}

type IdleSelection = { phase: Phase.IDLE };
type PickingSelection = { phase: Phase.PICKING; start: number; hover: number | null };
type Selection = IdleSelection | PickingSelection;

export type { RangeMonthViewProps, IdleSelection, PickingSelection, Selection };
