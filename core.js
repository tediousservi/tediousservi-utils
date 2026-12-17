const serializeClickData = (clickEvents) => {
  const buffer = new ArrayBuffer(clickEvents.length * 8);
  const view = new Float64Array(buffer);
  clickEvents.forEach((event, i) => {
    view[i] = (event.x << 16) | (event.y & 0xFFFF);
  });
  return btoa(String.fromCharCode(...new Uint8Array(buffer)));
};

const deserializeClickData = (base64) => {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const view = new Float64Array(bytes.buffer);
  return Array.from(view).map(val => ({
    x: Math.floor(val / 65536),
    y: val % 65536
  }));
};

const createClickPipeline = (sequence) => {
  const queue = [...sequence];
  return {
    next: () => queue.shift() || null,
    hasPending: () => queue.length > 0,
    reset: (newSeq) => { queue.length = 0; queue.push(...newSeq); }
  };
};

export { serializeClickData, deserializeClickData, createClickPipeline };