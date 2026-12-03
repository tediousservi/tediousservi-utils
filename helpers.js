const normalizeInterval = (ms) => Math.max(10, Math.min(ms, 60000));

const createClickSequence = (count, delay) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `click_${Date.now()}_${i}`,
    executeAt: Date.now() + (i * delay)
  }));
};

const sanitizeClickCoordinates = (x, y) => {
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
  return {
    x: clamp(x, 0, 1920),
    y: clamp(y, 0, 1080)
  };
};

const throttleExecution = (fn, limit) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      return fn(...args);
    }
  };
};

const eventEmitter = {
  subscribers: new Map(),
  on(event, cb) {
    if (!this.subscribers.has(event)) this.subscribers.set(event, []);
    this.subscribers.get(event).push(cb);
  },
  emit(event, data) {
    this.subscribers.get(event)?.forEach(cb => cb(data));
  }
};

export { 
  normalizeInterval, 
  createClickSequence, 
  sanitizeClickCoordinates, 
  throttleExecution, 
  eventEmitter 
};