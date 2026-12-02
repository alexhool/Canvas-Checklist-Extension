import getPeriod from './getPeriod';

afterEach(() => {
  jest.useRealTimers();
});

function monthPeriod(delta: number, rolling: boolean) {
  return getPeriod('Month', 1, 0, 0, delta, rolling);
}

test('Rolling month periods are contiguous at the end of a month', () => {
  jest.useFakeTimers().setSystemTime(new Date(2025, 0, 31, 10, 0, 0));
  for (let delta = -2; delta < 2; delta++) {
    const curr = monthPeriod(delta, true);
    const next = monthPeriod(delta + 1, true);
    expect(next.start.valueOf()).toBe(curr.end.valueOf());
  }
});

test('Rolling month period starts today and spans 30 days', () => {
  jest.useFakeTimers().setSystemTime(new Date(2025, 0, 31, 10, 0, 0));
  const { start, end } = monthPeriod(0, true);
  expect(start).toEqual(new Date(2025, 0, 31, 0, 0, 0));
  expect(end).toEqual(new Date(2025, 2, 2, 0, 0, 0));
});

test('Periods start and end exactly on the chosen hour and minute', () => {
  jest.useFakeTimers().setSystemTime(new Date(2025, 0, 6, 10, 20, 30, 537));
  for (const period of ['Day', 'ThreeDay', 'Week', 'Month'] as const) {
    const { start, end } = getPeriod(period, 1, 15, 0, 0, false);
    expect(start.getSeconds()).toBe(0);
    expect(start.getMilliseconds()).toBe(0);
    expect(end.getSeconds()).toBe(0);
    expect(end.getMilliseconds()).toBe(0);
  }
});

test('Calendar month periods follow calendar months', () => {
  jest.useFakeTimers().setSystemTime(new Date(2025, 0, 31, 10, 0, 0));
  const { start, end } = monthPeriod(1, false);
  expect(start).toEqual(new Date(2025, 1, 1, 0, 0, 0));
  expect(end).toEqual(new Date(2025, 2, 1, 0, 0, 0));
});

test('Before the start time the previous week is current', () => {
  jest.useFakeTimers().setSystemTime(new Date(2025, 0, 6, 10, 0, 0));
  const { start, end } = getPeriod('Week', 1, 15, 0, 0, false);
  expect(start).toEqual(new Date(2024, 11, 30, 15, 0, 0));
  expect(end).toEqual(new Date(2025, 0, 6, 15, 0, 0));
  const next = getPeriod('Week', 1, 15, 0, 1, false);
  expect(next.start).toEqual(end);
});

test('Rolling periods start at midnight', () => {
  jest.useFakeTimers().setSystemTime(new Date(2025, 0, 6, 10, 0, 0));
  const { start, end } = getPeriod('Day', 1, 15, 0, 0, true);
  expect(start).toEqual(new Date(2025, 0, 6, 0, 0, 0));
  expect(end).toEqual(new Date(2025, 0, 7, 0, 0, 0));
});
