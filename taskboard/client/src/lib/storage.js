export const TASKS_KEY = 'taskboard.v1.tasks';
export const UI_KEY = 'taskboard.v1.ui';

// Returns { value, error }. Corrupt data never throws: it falls back and flags the error.
export function load(key, fallback, isValid = () => true) {
  try {
    const raw = localStorage.getItem(key);
    if (raw == null) return { value: fallback, error: false };
    const parsed = JSON.parse(raw);
    if (!isValid(parsed)) return { value: fallback, error: true };
    return { value: parsed, error: false };
  } catch {
    return { value: fallback, error: true };
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: nothing more we can do without a server.
  }
}
