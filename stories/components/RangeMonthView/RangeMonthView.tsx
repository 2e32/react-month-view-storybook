import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import cn from 'classnames';

import MonthView, { Month, type MonthViewRenderOptionProps } from '@2e32/react-month-view';

import type { RangeMonthViewProps, Selection } from './types';
import {
  normalizeValue,
  isIdle,
  isPicking,
  createIdle,
  createPicking,
  computeRange,
  getRangeBounds,
} from './utils';

import './range-month-view.css';

const EMPTY_VALUE: number[] = [];
const ALL_MONTHS = Array.from({ length: 12 }, (_, i) => i);

const RangeMonthView = (props: RangeMonthViewProps) => {
  const {
    value = EMPTY_VALUE,
    options = ALL_MONTHS,
    onSelect,
    onChange,
    ...rest
  }: RangeMonthViewProps = props;

  const [selection, setSelection] = useState<Selection>(() => createIdle());

  // selection изменяется на hover (отказ от selection в зависимостях - используем реф)
  const selectionRef = useRef(selection);
  selectionRef.current = selection;

  const valueKey = value.join(',');

  useEffect(() => {
    // Если родитель сбросил value=[] - не оставляем первый клик в режиме picking
    setSelection((currSelection) => (isIdle(currSelection) ? currSelection : createIdle()));
  }, [valueKey]);

  // Текущий визуальный диапазон: idle - value, picking - рассчитывается [start, ... hover]
  const currentRange = useMemo(() => {
    return isIdle(selection)
      ? normalizeValue(value, options)
      : computeRange(options, selection.start, selection.hover ?? selection.start);
  }, [value, options, selection]);

  const currentRangeSet = useMemo(() => new Set(currentRange), [currentRange]);
  const [rangeStart, rangeEnd] = useMemo(() => getRangeBounds(currentRange), [currentRange]);

  const handleSelect = useCallback(
    (month: number) => {
      // Используем ref вместо selection, чтобы callback не изменялся при каждом изменении hover
      const currSelection = selectionRef.current;

      // Первый клик - фиксируем начало диапазона
      if (isIdle(currSelection)) {
        setSelection(createPicking({ start: month, hover: null }));
      } else {
        // Повторный клик по стартовому месяцу - отмена (deselect первого клика)
        if (month === currSelection.start) {
          setSelection(createIdle());
        } else {
          // Второй клик - завершаем диапазон, сразу переходим в idle
          const range = computeRange(options, currSelection.start, month);
          onSelect?.(range);
          onChange?.(range);

          setSelection(createIdle());
        }
      }
    },
    [options, onSelect, onChange]
  );

  // Если режим выбора диапазона (picking), то изменяем элемент, который стал hovered
  const updateHover = useCallback((month: number | null) => {
    setSelection((currSelection) =>
      isPicking(currSelection) && currSelection.hover !== month
        ? createPicking({ ...currSelection, hover: month })
        : currSelection
    );
  }, []);

  // Сброс hover при выходе курсора за пределы календаря
  const handleMouseLeave = useCallback(() => {
    updateHover(null);
  }, [updateHover]);

  const renderOption = useCallback(
    ({ month, shortName, current, disabled, change }: MonthViewRenderOptionProps) => {
      const isSelected = currentRangeSet.has(month);

      const isBound = isSelected && (month === rangeStart || month === rangeEnd);
      const isMiddle = isSelected && !isBound;

      return (
        <Month
          value={month}
          selected={isBound}
          current={current}
          disabled={disabled}
          className={cn({ 'range--middle': isMiddle })}
          onMouseEnter={() => updateHover(month)}
          onChange={change}
        >
          {shortName}
        </Month>
      );
    },
    [currentRangeSet, rangeStart, rangeEnd, updateHover]
  );

  return (
    <MonthView
      {...rest}
      options={options}
      renderOption={renderOption}
      onMouseLeave={handleMouseLeave}
      onSelect={handleSelect}
    />
  );
};

export default RangeMonthView;
