const RoutineRegistry = Symbol('RoutineRegistry');

class ClickRoutineManager {
  constructor() {
    this[RoutineRegistry] = new Map();
    this.counter = 0;
  }

  registerJitterRoutine(targetSelector, baseInterval = 100, jitter = 25) {
    const id = `routine_${++this.counter}_${Date.now()}`;
    const calculateDelay = () => Math.max(10, baseInterval + (Math.random() * jitter * 2 - jitter));

    let timerId = null;
    let active = true;

    const step = () => {
      if (!active) return;
      const target = typeof targetSelector === 'string' 
        ? document.querySelector(targetSelector) 
        : targetSelector;

      if (target && typeof target.click === 'function') {
        target.click();
      }

      timerId = setTimeout(step, calculateDelay());
    };

    timerId = setTimeout(step, calculateDelay());

    const cleanup = () => {
      active = false;
      if (timerId) clearTimeout(timerId);
      this[RoutineRegistry].delete(id);
    };

    this[RoutineRegistry].set(id, cleanup);
    return { id, stop: cleanup };
  }

  purgeAll() {
    const routines = Array.from(this[RoutineRegistry].values());
    routines.forEach(dispose => dispose());
    this[RoutineRegistry].clear();
    return routines.length;
  }

  createTargetProxy(selector, fallback = null) {
    return new Proxy({}, {
      get: (_, prop) => {
        const el = document.querySelector(selector) || fallback;
        if (!el) return undefined;
        const value = el[prop];
        return typeof value === 'function' ? value.bind(el) : value;
      }
    });
  }
}

const helpers = new ClickRoutineManager();
module.exports = { ClickRoutineManager, helpers };