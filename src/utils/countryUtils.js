import countryCodeMapping from '../countryCodeMapping';

// Normalize a string: trim, lowercase, remove diacritics and punctuation
const normalize = (s) => {
  if (!s || typeof s !== 'string') return '';
  // remove diacritics
  const stripped = s.normalize('NFD').replace(/\p{Diacritic}/gu, '');
  // keep letters and numbers and spaces only
  return stripped.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
};

// Build a normalized lookup map once
const normalizedMap = {};
Object.keys(countryCodeMapping).forEach(k => {
  const key = normalize(k);
  if (key) normalizedMap[key] = countryCodeMapping[k];
});

// Common alias map to help when API returns odd values
const aliases = {
  'united states of america': 'us',
  'united states': 'us',
  'usa': 'us',
  'uk': 'gb',
  'great britain': 'gb',
  'england': 'gb',
  'scotland': 'gb',
  'wales': 'gb',
  'uae': 'ae',
  'russia': 'ru',
};

export function findCountryCode(name) {
  if (!name) return null;
  const n = normalize(name);
  if (!n) return null;
  if (normalizedMap[n]) return normalizedMap[n];
  if (aliases[n]) return aliases[n];
  // try to match by substring (e.g., 'monte carlo' -> 'monaco')
  for (const key in normalizedMap) {
    if (n.includes(key) || key.includes(n)) return normalizedMap[key];
  }
  return null;
}

export default findCountryCode;
