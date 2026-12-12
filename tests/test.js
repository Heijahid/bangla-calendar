const assert = require('assert');
const { toBangla, toGregorian, monthLengths } = require('../script.js');
const eq = (a, b) => assert.deepStrictEqual(a, b);
// National-day anchors (Bangladesh revised calendar)
eq(toBangla(2026, 4, 14), { year: 1433, month: 1, day: 1 });    // Pohela Boishakh
eq(toBangla(2026, 4, 13), { year: 1432, month: 12, day: 30 });  // last day of the year
eq(toBangla(2026, 2, 21), { year: 1432, month: 11, day: 8 });   // 21 Feb = 8 Falgun
eq(toBangla(2024, 2, 21), { year: 1430, month: 11, day: 8 });   // also in a leap year
eq(toBangla(2026, 3, 26), { year: 1432, month: 12, day: 12 });  // 26 Mar = 12 Choitro
eq(toBangla(2024, 3, 26), { year: 1430, month: 12, day: 12 });  // leap year too
eq(toBangla(2026, 8, 5), { year: 1433, month: 4, day: 21 });    // 5 Aug = 21 Srabon
eq(toBangla(2026, 2, 14), { year: 1432, month: 11, day: 1 });   // 1 Falgun = 14 Feb
eq(toBangla(2026, 3, 15), { year: 1432, month: 12, day: 1 });   // 1 Choitro = 15 Mar
eq(toBangla(2026, 10, 17), { year: 1433, month: 7, day: 1 });   // 1 Kartik (month 6 has 31 days)
// Month lengths
eq(monthLengths(1432).reduce((a, b) => a + b), 365);           // Falgun 1432 overlaps Feb 2026 (not leap)
eq(monthLengths(1430)[10], 30);                                // Falgun 1430 overlaps Feb 2024 (leap)
eq(monthLengths(1430).reduce((a, b) => a + b), 366);
// Every year: 1 Boishakh is 14 April and round trip works for every day
for (let by = 1400; by <= 1500; by++) {
  const g = toGregorian(by, 1, 1);
  eq([g.month, g.day], [4, 14]);
  const lens = monthLengths(by);
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= lens[m - 1]; d++) {
    const x = toGregorian(by, m, d);
    eq(toBangla(x.year, x.month, x.day), { year: by, month: m, day: d });
  }
}
assert.throws(() => toGregorian(1432, 11, 30));  // Falgun 1432 has 29 days
assert.throws(() => toBangla(2026, 2, 30));
console.log('calendar tests passed');
