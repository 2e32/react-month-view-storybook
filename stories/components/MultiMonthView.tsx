import { useCallback, useMemo, cloneElement } from 'react';

import MonthView, {
  type MonthViewProps,
  type MonthViewRenderOptionProps,
} from '@2e32/react-month-view';

interface MultiMonthViewProps extends Omit<MonthViewProps, 'value' | 'allowDeselect' | 'onChange'> {
  value?: number[];
  maxSelection?: number;
  onChange?: (months: number[]) => void;
}

const EMPTY_VALUE: number[] = [];

const MultiMonthView = (props: MultiMonthViewProps) => {
  const {
    value = EMPTY_VALUE,
    maxSelection,
    onSelect,
    onDeselect,
    onChange,
    ...rest
  }: MultiMonthViewProps = props;

  const selectedSet = useMemo(() => new Set(value), [value]);

  const handleMonthClick = useCallback(
    (month: number) => {
      if (selectedSet.has(month)) {
        const next = value.filter((item) => item !== month);

        onDeselect?.(month);
        onChange?.(next);
      } else {
        if (maxSelection != null && value.length >= maxSelection) return;

        const next = [...value, month];

        onSelect?.(month);
        onChange?.(next);
      }
    },
    [value, selectedSet, maxSelection, onSelect, onDeselect, onChange]
  );

  const renderOption = useCallback(
    ({ month, defaultOption }: MonthViewRenderOptionProps) => {
      return selectedSet.has(month)
        ? cloneElement(defaultOption, { selected: true })
        : defaultOption;
    },
    [selectedSet]
  );

  return (
    <MonthView
      {...rest}
      value={undefined}
      renderOption={renderOption}
      onSelect={handleMonthClick}
    />
  );
};

export default MultiMonthView;
