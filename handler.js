const serializeClickData = (clickPayload) => {
  const signature = btoa(JSON.stringify(clickPayload));
  const timestamp = Date.now();
  return `${signature}.${timestamp}`;
};

const deserializeClickData = (encodedData) => {
  try {
    const [payload, ts] = encodedData.split('.');
    return {
      data: JSON.parse(atob(payload)),
      receivedAt: parseInt(ts, 10)
    };
  } catch (err) {
    return null;
  }
};

const sanitizeInterval = (val) => {
  const min = 50;
  const max = 10000;
  return Math.min(Math.max(parseInt(val, 10) || min, min), max);
};

const calculateBurstEfficiency = (clicks, duration) => {
  if (duration <= 0) return 0;
  const frequency = clicks / (duration / 1000);
  return parseFloat(frequency.toFixed(2));
};

const streamClickBuffer = (buffer) => {
  return buffer.reduce((acc, curr) => {
    acc.push({ ...curr, processed: true });
    return acc;
  }, []);
};

module.exports = {
  serializeClickData,
  deserializeClickData,
  sanitizeInterval,
  calculateBurstEfficiency,
  streamClickBuffer
};