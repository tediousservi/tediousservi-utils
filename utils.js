class AutoclickGuardError extends Error {
  constructor(code, detail) {
    super(`[AutoclickGuard:${code}] ${detail}`);
    this.code = code;
    this.timestamp = Date.now();
  }
}

const SAFE_BOUNDS = { minX: 0, minY: 0, maxX: 7680, maxY: 4320 };

export const createResilientClicker = (rawExecutor) => {
  const state = { failureCount: 0, lastCoords: [0, 0], lastExecution: 0 };

  return new Proxy(rawExecutor, {
    apply(target, thisArg, argArray) {
      const [x, y, options = {}] = argArray;

      try {
        if (typeof x !== 'number' || typeof y !== 'number' || Number.isNaN(x) || Number.isNaN(y)) {
          throw new AutoclickGuardError('INVALID_COORDS', `Received non-numeric coordinates: (${x}, ${y})`);
        }

        const clampedX = Math.max(SAFE_BOUNDS.minX, Math.min(x, SAFE_BOUNDS.maxX));
        const clampedY = Math.max(SAFE_BOUNDS.minY, Math.min(y, SAFE_BOUNDS.maxY));

        if ((clampedX !== x || clampedY !== y) && options.strictBounds) {
          throw new AutoclickGuardError('OUT_OF_BOUNDS', `Coords (${x}, ${y}) exceed target boundaries`);
        }

        const now = Date.now();
        if (now - state.lastExecution < (options.minInterval || 5)) {
          throw new AutoclickGuardError('THROTTLE_LIMIT', 'Click frequency exceeded safety threshold');
        }

        state.lastExecution = now;
        state.lastCoords = [clampedX, clampedY];
        state.failureCount = 0;

        return Reflect.apply(target, thisArg, [clampedX, clampedY, options]);
      } catch (err) {
        state.failureCount++;

        if (err instanceof AutoclickGuardError) {
          if (err.code === 'OUT_OF_BOUNDS' && options.fallbackToLast) {
            return Reflect.apply(target, thisArg, [...state.lastCoords, options]);
          }
          if (err.code === 'THROTTLE_LIMIT') {
            return false;
          }
        }

        if (state.failureCount > 5) {
          state.failureCount = 0;
          state.lastCoords = [0, 0];
        }

        return { error: true, reason: err.message, code: err.code || 'UNKNOWN' };
      }
    }
  });
};