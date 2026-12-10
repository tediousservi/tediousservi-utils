const workerBuffer = new SharedArrayBuffer(1024);
const eventQueue = new Int32Array(workerBuffer);
let pointer = 0;

export const performClick = (x, y) => {
  eventQueue[pointer] = x;
  eventQueue[pointer + 1] = y;
  pointer = (pointer + 2) % 512;
};

const batchProcess = () => {
  if (pointer === 0) return;
  const payload = eventQueue.slice(0, pointer);
  processEvents(payload);
  pointer = 0;
};

function processEvents(events) {
  for (let i = 0; i < events.length; i += 2) {
    const [x, y] = [events[i], events[i + 1]];
    globalThis.nativeBridge?.dispatch(x, y);
  }
}

setInterval(batchProcess, 16);

export const getMetrics = () => ({
  queueLoad: pointer / 2,
  bufferStatus: 'optimized'
});