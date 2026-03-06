import cn from 'classnames';

import { type MonthViewRenderOptionProps } from '@2e32/react-month-view';

export const renderCustomOption = (renderProps: MonthViewRenderOptionProps) => {
  const { month, shortName, selected, current, disabled, change } = renderProps;

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn('custom-month', {
        'custom-month--selected': selected,
        'custom-month--current': current && !selected,
      })}
      onClick={() => change?.(month)}
    >
      {shortName}
    </button>
  );
};

export const renderSummerMonth = (renderProps: MonthViewRenderOptionProps) => {
  const { month, shortName, selected, current, disabled, defaultOption, change } = renderProps;

  const isSummer = month >= 5 && month <= 7;

  return isSummer ? (
    <button
      type="button"
      className={cn('e-month-view__month', {
        'e-month-view__month--selected': selected,
        'e-month-view__month--current': current && !selected,
      })}
      disabled={disabled}
      onClick={() => change?.(month)}
    >
      <div className="summer-month">
        <span>{shortName}</span>
        <span
          className={cn('summer-month__badge', {
            'summer-month__badge--selected': selected,
          })}
        >
          sum
        </span>
      </div>
    </button>
  ) : (
    defaultOption
  );
};
