const retry = async (fn, { attempts = 3, delay = 1000, factor = 2 } = {}) => {
  let lastError;
  let currentDelay = delay;

  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (i === attempts - 1) break;
      
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      currentDelay *= factor;
      
      const jitter = Math.random() * 200;
      currentDelay += jitter;
    }
  }

  throw lastError;
};

const autoClickWrapper = async (targetFn, config) => {
  try {
    return await retry(targetFn, config);
  } catch (err) {
    console.error('[tediousservi-utils] Critical failure:', err.message);
    return null;
  }
};

module.exports = { retry, autoClickWrapper };