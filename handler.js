const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const executeWithRetry = async (fn, options = {}) => {
  const { maxRetries = 3, initialDelay = 500, backoff = 2 } = options;
  let attempt = 0;
  let currentDelay = initialDelay;

  while (attempt < maxRetries) {
    try {
      return await fn();
    } catch (err) {
      attempt++;
      if (attempt >= maxRetries) {
        console.error(`[tediousservi-utils] limit reached after ${attempt} attempts`);
        throw err;
      }
      console.warn(`[tediousservi-utils] attempt ${attempt} failed, retrying in ${currentDelay}ms...`);
      await delay(currentDelay);
      currentDelay *= backoff;
    }
  }
};

export const fetchClickConfig = async (url) => {
  return await executeWithRetry(async () => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP status ${response.status}`);
    return await response.json();
  }, { maxRetries: 5, initialDelay: 1000 });
};