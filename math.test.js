const subtraction=require('./math');

test('checking subtraction function', () => {
  expect(subtraction(20, 2)).toBe(22)
});