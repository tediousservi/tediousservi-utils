const CLICK_TYPES = new Set(['left', 'right', 'middle', 'double']);

class AutoclickEngine {
  constructor(options = {}) {
    this.options = this.sanitize(options);
    this.clickCount = 0;
  }

  sanitize(opts) {
    return {
      x: Math.max(0, Math.floor(opts.x || 0)),
      y: Math.max(0, Math.floor(opts.y || 0)),
      interval: Math.max(16, Number(opts.interval) || 100),
      type: CLICK_TYPES.has(opts.type) ? opts.type : 'left',
      maxClicks: Math.max(1, Number(opts.maxClicks) || Infinity)
    };
  }

  *loopValidator(instructions) {
    let count = 0;
    for (const item of instructions) {
      if (count >= this.options.maxClicks) break;

      const hasValidCoords = typeof item?.x === 'number' && typeof item?.y === 'number' 
        && !Number.isNaN(item.x) && !Number.isNaN(item.y);
      const hasValidDelay = typeof item?.delay === 'number' && item.delay >= 0;

      if (!hasValidCoords || !hasValidDelay) {
        yield { valid: false, error: 'INVALID_INPUT_PAYLOAD', item };
        continue;
      }

      count++;
      yield { valid: true, item: { x: item.x | 0, y: item.y | 0, delay: item.delay } };
    }
  }

  processQueue(queue) {
    const validated = [];
    const stream = this.loopValidator(Array.isArray(queue) ? queue : []);

    for (const step of stream) {
      if (step.valid) {
        this.clickCount++;
        validated.push({ ...step.item, id: this.clickCount, timestamp: Date.now() });
      } else {
        validated.push(step);
      }
    }
    return validated;
  }
}

module.exports = { AutoclickEngine };