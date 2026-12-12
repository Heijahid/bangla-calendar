// Bangladesh revised Bangla calendar <-> Gregorian converter.
// Rules used: year starts 14 April. Months 1-6 (Boishakh-Ashwin) have 31 days, months 7-10 and Choitro have 30 days,
// Falgun (month 11) has 29 days, or 30 when the Gregorian February it overlaps is a leap February (revised calendar in force since 2019).
const MONTHS = ['বৈশাখ','জ্যৈষ্ঠ','আষাঢ়','শ্রাবণ','ভাদ্র','আশ্বিন','কার্তিক','অগ্রহায়ণ','পৌষ','মাঘ','ফাল্গুন','চৈত্র'];
const MONTHS_EN = ['Boishakh','Joishtho','Asharh','Srabon','Bhadro','Ashwin','Kartik','Agrahayan','Poush','Magh','Falgun','Choitro'];
const WEEKDAYS = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
const BN = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
const bn = n => String(n).replace(/[0-9]/g, d => BN[d]);
const DAY = 86400000;
const isLeap = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

// Gregorian year in which Bangla year `by` starts (14 April)
const startGreg = by => by + 593;
function monthLengths(by) {
  const leapFalgunYear = isLeap(startGreg(by) + 1);
  return [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leapFalgunYear ? 30 : 29, 30];
}
function toBangla(y, m, d) {            // m: 1-12 Gregorian
  const t = Date.UTC(y, m - 1, d);
  const check = new Date(t);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) throw new Error('Invalid date');
  let g = Date.UTC(y, 3, 14) <= t ? y : y - 1;
  let off = Math.round((t - Date.UTC(g, 3, 14)) / DAY);
  const by = g - 593, lens = monthLengths(by);
  let mi = 0;
  while (off >= lens[mi]) { off -= lens[mi]; mi++; }
  return { year: by, month: mi + 1, day: off + 1 };
}
function toGregorian(by, bm, bd) {
  if (bm < 1 || bm > 12) throw new Error('Month must be 1-12');
  const lens = monthLengths(by);
  if (bd < 1 || bd > lens[bm - 1]) throw new Error(`${MONTHS[bm - 1]} ${bn(by)} has ${lens[bm - 1]} days`);
  let off = bd - 1;
  for (let i = 0; i < bm - 1; i++) off += lens[i];
  const dt = new Date(Date.UTC(startGreg(by), 3, 14) + off * DAY);
  return { year: dt.getUTCFullYear(), month: dt.getUTCMonth() + 1, day: dt.getUTCDate() };
}
const weekday = (y, m, d) => new Date(Date.UTC(y, m - 1, d)).getUTCDay();
const fmtBangla = b => `${bn(b.day)} ${MONTHS[b.month - 1]} ${bn(b.year)}`;

if (typeof module !== 'undefined') module.exports = { toBangla, toGregorian, monthLengths, isLeap, weekday, fmtBangla, MONTHS, bn };

if (typeof document !== 'undefined') {
  const $ = id => document.getElementById(id);
  const fmtG = g => new Date(Date.UTC(g.year, g.month - 1, g.day)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  $('bmonth').innerHTML = MONTHS.map((m, i) => `<option value="${i + 1}">${m} (${MONTHS_EN[i]})</option>`).join('');
  function fromG() {
    const v = $('gdate').value; if (!v) return;
    const [y, m, d] = v.split('-').map(Number);
    try { const b = toBangla(y, m, d); $('r1').innerHTML = `<div class="big">${fmtBangla(b)}</div><div>${WEEKDAYS[weekday(y, m, d)]} · ${MONTHS_EN[b.month - 1]} ${b.day}, ${b.year} BS`; $('e1').textContent = ''; }
    catch (e) { $('e1').textContent = e.message; }
  }
  function fromB() {
    const y = +$('byear').value, m = +$('bmonth').value, d = +$('bday').value;
    try { const g = toGregorian(y, m, d); $('r2').innerHTML = `<div class="big">${fmtG(g)}</div><div>${WEEKDAYS[weekday(g.year, g.month, g.day)]}</div>`; $('e2').textContent = ''; }
    catch (e) { $('e2').textContent = e.message; $('r2').textContent = ''; }
  }
  $('gdate').addEventListener('input', fromG);
  ['byear', 'bmonth', 'bday'].forEach(i => $(i).addEventListener('input', fromB));
  const now = new Date(), iso = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $('gdate').value = iso; fromG();
  const b = toBangla(now.getFullYear(), now.getMonth() + 1, now.getDate());
  $('byear').value = b.year; $('bmonth').value = b.month; $('bday').value = b.day; fromB();
  $('today').innerHTML = `আজ: <b>${fmtBangla(b)}</b>, ${WEEKDAYS[now.getDay()]}`;
}
