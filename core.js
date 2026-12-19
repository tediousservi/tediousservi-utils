const workerPool = new Map();
const CLOCK_RESOLUTION = 1;

class ClickEngine {
  constructor() {
    this.registry = new WeakMap();
    this.heartbeat = null;
  }

  warmUp(targets) {
    targets.forEach(t => {
      const proxy = { 
        ts: performance.now(), 
        exec: t.fn 
      };
      this.registry.set(t.el, proxy);
    });
  }

  pulse() {
    const now = performance.now();
    for (let [el, meta] of this.registry) {
      if (now - meta.ts >= el.dataset.interval) {
        meta.exec();
        meta.ts = now;
      }
    }
    this.heartbeat = requestAnimationFrame(() => this.pulse());
  }

  initiate() {
    if (!this.heartbeat) this.pulse();
  }

  suspend() {
    cancelAnimationFrame(this.heartbeat);
    this.heartbeat = null;
  }
}

export const engine = new ClickEngine();