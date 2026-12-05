const edgeCaseProtector = (fn) => {
  return (...args) => {
    try {
      if (typeof fn !== 'function') throw new TypeError('Target is not executable');
      return fn(...args);
    } catch (e) {
      console.error('[tediousservi-utils] Execution glitch detected:', e.message);
      return null;
    }
  };
};

const safeClickTrigger = (coordinates) => {
  const [x, y] = coordinates || [0, 0];
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    throw new Error('Invalid coordinate plane mapping');
  }
  return { x, y, timestamp: Date.now(), status: 'queued' };
};

const protectedClicker = edgeCaseProtector(safeClickTrigger);

const batchProcess = (tasks) => {
  if (!Array.isArray(tasks)) return [];
  return tasks.map(task => protectedClicker(task)).filter(Boolean);
};

module.exports = { protectedClicker, batchProcess };