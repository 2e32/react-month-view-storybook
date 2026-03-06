import { useState, useEffect, useCallback, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import MonthView, { type MonthName } from '@2e32/react-month-view';

import { log, getCurrentMonth, renderCustomOption, renderSummerMonth } from './utils';

const meta: Meta<typeof MonthView> = {
  title: 'Example/MonthView/props',
  component: MonthView,
};

export default meta;

type Story = StoryObj<typeof MonthView>;

const currentMonth = getCurrentMonth();

const RefStory = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log(ref.current);
  }, []);

  return (
    <>
      <p>See console</p>
      <MonthView ref={ref} />
    </>
  );
};

export const Ref: Story = {
  name: 'ref',
  render: () => <RefStory />,
};

export const Value: Story = {
  name: 'value',
  render: () => (
    <>
      <p>Первый месяц</p>
      <MonthView value={0} />
      <p>Текущий месяц</p>
      <MonthView value={currentMonth} />
      <p>Последний месяц</p>
      <MonthView value={11} />
    </>
  ),
};

export const Options: Story = {
  name: 'options',
  render: () => (
    <>
      <p>Первый квартал</p>
      <MonthView options={[0, 1, 2]} />
      <p>Второе полугодие</p>
      <MonthView options={[6, 7, 8, 9, 10, 11]} />
    </>
  ),
};

export const OptionsPerRow: Story = {
  name: 'optionsPerRow',
  render: () => (
    <>
      <p>В строке только 1 опция (одна колонка)</p>
      <MonthView optionsPerRow={1} />
      <p>В строке 2 опции (две колонки)</p>
      <MonthView optionsPerRow={2} />
      <p>
        В строке 8 опций (опций меньше, чем допустимое количество в строке, поэтому они
        располагаются в одну строку и дополняются пустыми ячейками)
      </p>
      <MonthView options={[0, 1, 2, 3, 4]} optionsPerRow={8} />
    </>
  ),
};

export const Locale: Story = {
  name: 'locale',
  render: () => (
    <>
      <p>Your browser locale (default)</p>
      <MonthView />
      <p>English</p>
      <MonthView locale="en-US" />
      <p>Georgian</p>
      <MonthView locale="ka-GE" />
      <p>Japanese</p>
      <MonthView locale="ja-JP" />
    </>
  ),
};

export const ClassName: Story = {
  name: 'className',
  args: { className: 'custom-view' },
};

export const Style: Story = {
  name: 'style',
  args: {
    style: {
      background: 'linear-gradient(180deg, #fff, #f0f0f0)',
      border: '1px solid #999',
      borderRadius: '8px',
    },
  },
};

export const RowClassName: Story = {
  name: 'rowClassName',
  args: { rowClassName: 'custom-row' },
};

export const Disabled: Story = {
  name: 'disabled',
  args: {
    value: currentMonth,
    disabled: true,
    showCurrent: true,
  },
};

export const Block: Story = {
  name: 'block',
  args: { block: true },
};

export const ShowCurrent: Story = {
  name: 'showCurrent',
  args: { showCurrent: true },
};

const AllowDeselectStory = () => {
  const [month, setMonth] = useState<number>();

  return (
    <>
      <p>Month: {month}</p>
      <MonthView value={month} allowDeselect onChange={setMonth} />
    </>
  );
};

export const AllowDeselect: Story = {
  name: 'allowDeselect',
  render: () => <AllowDeselectStory />,
};

const fullName = ({ name }: MonthName) => name;
const upperCase = ({ shortName }: MonthName) => shortName.toUpperCase();
const monthNumber = ({ month }: MonthName) => month + 1;

export const OptionContent: Story = {
  name: 'optionContent',
  render: () => (
    <>
      <p>Полное название</p>
      <MonthView optionContent={fullName} />
      <p>Верхний регистр</p>
      <MonthView optionContent={upperCase} />
      <p>Номер месяца</p>
      <MonthView optionContent={monthNumber} />
    </>
  ),
};

const disablePastMonths = (month: number) => month < currentMonth;
const disableFutureMonths = (month: number) => month > currentMonth;
const disableEvenMonths = (month: number) => month % 2 === 0;
const disableOutOfRange = (month: number) => month < currentMonth - 2 || month > currentMonth + 2;

export const OptionDisabled: Story = {
  name: 'optionDisabled',
  render: () => (
    <>
      <p>Прошлые</p>
      <MonthView showCurrent optionDisabled={disablePastMonths} />
      <p>Будущие</p>
      <MonthView showCurrent optionDisabled={disableFutureMonths} />
      <p>Четные</p>
      <MonthView showCurrent optionDisabled={disableEvenMonths} />
      <p>Вне диапазона</p>
      <MonthView showCurrent optionDisabled={disableOutOfRange} />
    </>
  ),
};

export const RenderOption: Story = {
  name: 'renderOption',
  render: () => (
    <>
      <p>Собственная реализация опции</p>
      <MonthView showCurrent renderOption={renderCustomOption} />
      <p>Летние месяцы</p>
      <MonthView renderOption={renderSummerMonth} />
    </>
  ),
};

const OnSelectStory = () => {
  const [month, setMonth] = useState<number>();

  return (
    <>
      <p>Month: {month}</p>
      <MonthView value={month} onSelect={setMonth} />
    </>
  );
};

export const OnSelect: Story = {
  name: 'onSelect',
  render: () => <OnSelectStory />,
};

const OnDeselectStory = () => {
  const [month, setMonth] = useState<number>();

  const handleDeselect = useCallback((deselectedMonth: number) => {
    log(`Deselected ${deselectedMonth}`);
    setMonth(undefined);
  }, []);

  return (
    <>
      <p>Month: {month}</p>
      <MonthView value={month} allowDeselect onSelect={setMonth} onDeselect={handleDeselect} />
    </>
  );
};

export const OnDeselect: Story = {
  name: 'onDeselect',
  render: () => <OnDeselectStory />,
};

const OnChangeStory = () => {
  const [month, setMonth] = useState<number>();

  return (
    <>
      <p>Month: {month}</p>
      <MonthView value={month} onChange={setMonth} />
    </>
  );
};

export const OnChange: Story = {
  name: 'onChange',
  render: () => <OnChangeStory />,
};
