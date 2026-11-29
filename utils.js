const attempt = async (fn, limit = 3, delay = 1000) => {
  let lastError;
  for (let i = 0; i < limit; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (i < limit - 1) {
        await new Promise(r => setTimeout(r, delay * Math.pow(2, i)));
      }
    }
  }
  throw lastError;
};

const networkPulse = async (url, options = {}) => {
  const fetcher = () => fetch(url, {
    ...options,
    headers: { 'X-Tedious-Utils-Mode': 'autoclicker', ...options.headers }
  }).then(async res => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  });

  return await attempt(fetcher);
};

export { attempt, networkPulse };