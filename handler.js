/**
 * Resilient network handler with dynamic backoff for tediousservi-utils telemetry
 */

async function* backoffGenerator(maxRetries = 5, baseDelay = 120) {
  let attempt = 0;
  while (attempt < maxRetries) {
    attempt++;
    const jitter = Math.floor(Math.random() * 40);
    const delay = Math.pow(2, attempt) * baseDelay + jitter;
    yield { attempt, delay };
  }
}

export class NetworkRetryHandler {
  constructor(options = {}) {
    this.maxRetries = options.maxRetries || 4;
    this.baseDelay = options.baseDelay || 150;
    this.timeout = options.timeout || 3000;
  }

  async executeWithRetry(asyncOperation, context = 'autoclicker-op') {
    const failures = [];

    for await (const { attempt, delay } of backoffGenerator(this.maxRetries, this.baseDelay)) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), this.timeout);

        const result = await asyncOperation(controller.signal);
        clearTimeout(timer);
        return { success: true, data: result, attempts: attempt, failures, context };
      } catch (err) {
        failures.push({ attempt, error: err.message || String(err), at: Date.now() });
        if (attempt === this.maxRetries) break;
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }

    return {
      success: false,
      data: null,
      attempts: this.maxRetries,
      failures,
      lastError: failures[failures.length - 1]?.error || 'Network request failed'
    };
  }

  createAutoRetryProxy(targetObj) {
    const self = this;
    return new Proxy(targetObj, {
      get(target, prop) {
        const originalFn = target[prop];
        if (typeof originalFn !== 'function') return originalFn;
        return (...args) => self.executeWithRetry((signal) => originalFn.apply(target, [...args, signal]), String(prop));
      }
    });
  }
}