class CoreEngine {
  constructor(maxEvents = 4096) {
    // TypedArray ring buffer prevents GC overhead during high CPS bursts
    this.buffer = new Int32Array(maxEvents * 2);
    this.head = 0;
    this.tail = 0;
    this.capacity = maxEvents;
    this.running = false;
    this.subscribers = new Map();
    this.lastTick = performance.now();
  }

  registerTarget(id, callback) {
    this.subscribers.set(id, callback);
    return this;
  }

  scheduleClick(targetId, delayMs = 0) {
    const nextHead = (this.head + 1) % this.capacity;
    if (nextHead === this.tail) return false;

    const idx = this.head * 2;
    this.buffer[idx] = Math.max(0, delayMs | 0);
    this.buffer[idx + 1] = targetId | 0;
    this.head = nextHead;

    if (!this.running) {
      this.running = true;
      this.lastTick = performance.now();
      this.drainLoop();
    }
    return true;
  }

  drainLoop() {
    if (!this.running) return;

    const now = performance.now();
    const delta = now - this.lastTick;
    this.lastTick = now;

    while (this.tail !== this.head) {
      const idx = this.tail * 2;
      const remaining = this.buffer[idx] - delta;
      const targetId = this.buffer[idx + 1];

      if (remaining > 0) {
        this.buffer[idx] = remaining;
        break;
      }

      this.tail = (this.tail + 1) % this.capacity;
      const callback = this.subscribers.get(targetId);
      if (callback) callback(now);
    }

    if (this.tail === this.head) {
      this.running = false;
    } else {
      if (typeof setImmediate === 'function') {
        setImmediate(() => this.drainLoop());
      } else {
        setTimeout(() => this.drainLoop(), 0);
      }
    }
  }

  stop() {
    this.running = false;
    this.head = 0;
    this.tail = 0;
  }
}

module.exports = { CoreEngine };