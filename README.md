# Bangla Date Converter (বাংলা তারিখ)

Converts between Gregorian dates and the Bangladesh **revised Bangla calendar** (in force since 2019): Boishakh–Ashwin 31 days, Kartik–Magh and Choitro 30 days, Falgun 29 (30 in leap years); 14 April = 1 Boishakh.

Live: https://heijahid.github.io/bangla-calendar/ (Settings → Pages → main, / root)

Tests: `node tests/test.js` (national-day anchors such as 21 Feb = 8 Falgun, 26 Mar = 12 Choitro, 5 Aug = 21 Srabon; round trip over 100 years).
Not the old calendar used in West Bengal. MIT License.
