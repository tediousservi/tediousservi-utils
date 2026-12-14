const jitter = (base, variance = 0.15) => Math.floor(base * (1 + (Math.random() * 2 - 1) * variance));

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, jitter(ms)));

const humanCurve = (startX, startY, endX, endY, steps = 10) => {
  const path = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const bezier = t * t * (3 - 2 * t);
    const x = startX + (endX - startX) * bezier + (Math.sin(t * Math.PI) * 5);
    const y = startY + (endY - startY) * bezier + (Math.cos(t * Math.PI) * 5);
    path.push({ x: Math.round(x), y: Math.round(y) });
  }
  return path;
};

const throttleClick = (fn, delay = 50) => {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      return fn(...args);
    }
  };
};

const entropyPool = {
  seed: Date.now(),
  next() {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }
};

module.exports = { jitter, sleep, humanCurve, throttleClick, entropyPool };