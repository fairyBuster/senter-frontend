// Cross-page flow state (selected product, deposit order, etc.). Persisted to
// sessionStorage so a refresh keeps the in-progress flow; falls back to memory.
const PREFIX = 'sntr.flow.';
const memory = new Map();

export const flowStore = {
  get(key, fallback = null) {
    try {
      const raw = window.sessionStorage.getItem(PREFIX + key);
      if (raw !== null && raw !== undefined) return JSON.parse(raw);
    } catch {
      /* ignore */
    }
    return memory.has(key) ? memory.get(key) : fallback;
  },
  set(key, value) {
    memory.set(key, value);
    try {
      window.sessionStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      /* ignore */
    }
    return value;
  },
  remove(key) {
    memory.delete(key);
    try {
      window.sessionStorage.removeItem(PREFIX + key);
    } catch {
      /* ignore */
    }
  },
  clear() {
    memory.clear();
    try {
      for (const k of Object.keys(window.sessionStorage)) {
        if (k.startsWith(PREFIX)) window.sessionStorage.removeItem(k);
      }
    } catch {
      /* ignore */
    }
  },
};

// Non-serializable scratch space (e.g. File objects waiting for upload).
const scratch = new Map();
export const flowScratch = {
  get: (key, fallback = null) => (scratch.has(key) ? scratch.get(key) : fallback),
  set: (key, value) => {
    if (value === null || value === undefined) scratch.delete(key);
    else scratch.set(key, value);
  },
  remove: (key) => scratch.delete(key),
};
