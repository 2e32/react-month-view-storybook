import MonthView from '@2e32/react-month-view';

import { getCurrentMonth } from '../utils';

type PresetValue = (month: number) => number;

export interface Preset {
  label: string;
  value: PresetValue;
}

interface PresetMonthViewProps {
  value?: number;
  presets: Preset[];
  onChange?: (month: number) => void;
}

const PresetMonthView = ({ value, presets, onChange }: PresetMonthViewProps) => {
  const currentMonth = getCurrentMonth();

  const handlePresetClick = (getValue: PresetValue) => {
    if (onChange) {
      const nextValue = getValue(currentMonth);
      onChange(nextValue);
    }
  };

  return (
    <div className="presets">
      <div className="presets__sidebar">
        {presets.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="presets__button"
            onClick={() => handlePresetClick(preset.value)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <MonthView value={value} showCurrent onChange={onChange} />
    </div>
  );
};

export default PresetMonthView;
