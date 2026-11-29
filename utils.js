const retryNetworkOperation = async (fn, maxRetries = 3, delay = 1000) => {
  let lastError;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries - 1) {
        await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, attempt)));
      }
    }
  }
  throw lastError;
};

const createRobustRequest = (requestFn) => {
  return async (...args) => {
    const operation = () => requestFn(...args);
    const backoff = (err) => err.status === 429 || err.status >= 500;
    
    try {
      return await retryNetworkOperation(operation);
    } catch (e) {
      if (backoff(e)) {
        console.error('Critical network failure in tediousservi-utils:', e.message);
      }
      throw e;
    }
  };
};

module.exports = { retryNetworkOperation, createRobustRequest };