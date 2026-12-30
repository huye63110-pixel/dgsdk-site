import { webCoverage } from './webCoverage.mjs';

const key = 'shidike.bar-request.v1';
const lifetime = 2 * 60 * 1000;

// A field that still contains an untouched example must stay blank on the
// inquiry. Substitute a valid number only while checking the other inputs.
function valid(values) {
  return Array.isArray(values) && values.length === 3 && values.some(n => n !== null)
    && !!webCoverage(...values.map(n => n === null ? 1 : n));
}

// No customer inputs in the URL. Only an explicit request in this tab can
// transfer measurements to the inquiry form.
export function saveBarRequest(values) {
  if (!valid(values)) return false;
  try {
    sessionStorage.setItem(key, JSON.stringify({ created: Date.now(), values }));
    return true;
  } catch {
    return false;
  }
}

export function takeBarRequest() {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    sessionStorage.removeItem(key);
    const { created, values } = JSON.parse(raw);
    const age = Date.now() - created;
    if (!Number.isFinite(created) || age < 0 || age > lifetime) return null;
    return valid(values) ? values : null;
  } catch {
    return null;
  }
}
