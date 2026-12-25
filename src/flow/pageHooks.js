// Bridge between DOM-level page bindings and custom flow actions. The active
// page binding registers its handlers here; actions.js calls them by name.
let hooks = {};

export function setPageHooks(next) {
  hooks = next && typeof next === 'object' ? next : {};
}

export function clearPageHooks() {
  hooks = {};
}

export function callHook(name, ...args) {
  const fn = hooks && hooks[name];
  if (typeof fn !== 'function') return undefined;
  try {
    return fn(...args);
  } catch (err) {
    console.warn(`[hook:${name}]`, err);
    return undefined;
  }
}
