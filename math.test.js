const addition=require('./math');

test('checking addition function', () => {
  expect(addition(10, 2)).toBe(12);
});