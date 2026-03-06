import { useState, useCallback } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import MonthView from '@2e32/react-month-view';

import { Modal, MultiMonthView, RangeMonthView, PresetMonthView, type Preset } from './components';
import { log } from './utils';

const meta: Meta<typeof MonthView> = {
  title: 'Example/MonthView/usage',
  component: MonthView,
};

export default meta;

type Story = StoryObj<typeof MonthView>;

const MultiMonthViewStory = () => {
  const [months, setMonths] = useState<number[]>([]);

  return (
    <>
      <p>Months: {months.join(', ')}</p>
      <MultiMonthView
        value={months}
        maxSelection={6}
        showCurrent
        onSelect={(m) => log(`Select ${m}`)}
        onDeselect={(m) => log(`DeSelect ${m}`)}
        onChange={setMonths}
      />
    </>
  );
};

export const MultiMonthViewExample: Story = {
  name: 'MultiMonthView',
  render: () => <MultiMonthViewStory />,
};

const RangeMonthViewStory = () => {
  const [months, setMonths] = useState<number[]>([]);

  return (
    <>
      <p>Months: {months.join(', ')}</p>
      <RangeMonthView value={months} onChange={setMonths} />
    </>
  );
};

export const RangeMonthViewExample: Story = {
  name: 'RangeMonthView',
  render: () => <RangeMonthViewStory />,
};

const presets: Preset[] = [
  { label: 'Current month', value: (currMonth) => currMonth },
  { label: 'Prev month', value: (currMonth) => (currMonth > 0 ? currMonth - 1 : 11) },
  { label: 'Next month', value: (currMonth) => (currMonth < 11 ? currMonth + 1 : 0) },
  { label: 'First month', value: () => 0 },
  { label: 'Last month', value: () => 11 },
];

const PresetsStory = () => {
  const [month, setMonth] = useState<number>();

  return <PresetMonthView value={month} presets={presets} onChange={setMonth} />;
};

export const Presets: Story = {
  render: () => <PresetsStory />,
};

const DialogStory = () => {
  const [month, setMonth] = useState<number>();
  const [open, setOpen] = useState(false);

  const handleSelect = (month: number) => {
    setMonth(month);
    setOpen(false);
  };

  return (
    <>
      <Modal open={open} onClose={() => setOpen(false)}>
        <MonthView value={month} onSelect={handleSelect} />
      </Modal>

      <p>Month: {month}</p>
      <button onClick={() => setOpen(true)}>Open</button>
    </>
  );
};

export const Dialog: Story = {
  render: () => <DialogStory />,
};

const ConfirmStory = () => {
  const [month, setMonth] = useState<number>();
  const [pendingMonth, setPendingMonth] = useState<number | null>(null);

  const handleSelect = useCallback((selectedMonth: number) => {
    setPendingMonth(selectedMonth);
  }, []);

  const handleConfirm = () => {
    if (pendingMonth != null) {
      setMonth(pendingMonth);
      setPendingMonth(null);
    }
  };

  const handleCancel = () => {
    setPendingMonth(null);
  };

  return (
    <>
      <Modal open={pendingMonth != null} onClose={handleCancel}>
        <p>
          Select <strong>{pendingMonth}</strong>?
        </p>
        <button type="button" onClick={handleConfirm}>
          Yes
        </button>
        <button type="button" onClick={handleCancel}>
          No
        </button>
      </Modal>

      <p>Month: {month}</p>
      <MonthView value={month} onSelect={handleSelect} />
    </>
  );
};

export const Confirm: Story = {
  render: () => <ConfirmStory />,
};
