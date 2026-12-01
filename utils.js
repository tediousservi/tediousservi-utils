const retry = (fn, { attempts = 3, delay = 1000, backoff = 2 } = {}) => async (...args) => {
  let lastError;
  let currentDelay = delay;

  for (let i = 0; i < attempts; i++) {
    try {
      return await fn(...args);
    } catch (err) {
      lastError = err;
      if (i === attempts - 1) break;
      
      await new Promise((resolve) => setTimeout(resolve, currentDelay));
      currentDelay *= backoff;
    }
  }

  throw lastError;
};

const fetchWithRetry = retry(async (url, options = {}) => {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
});

module.exports = { retry, fetchWithRetry };