const clicks = { count: 0, active: false };

const mousePulse = (x, y) => {
  const event = new MouseEvent('click', { clientX: x, clientY: y, bubbles: true });
  document.elementFromPoint(x, y)?.dispatchEvent(event);
  clicks.count++;
  return clicks.count;
};

const streamSequence = (coords, interval) => {
  let i = 0;
  const handle = setInterval(() => {
    if (!clicks.active || i >= coords.length) return clearInterval(handle);
    const { x, y } = coords[i++];
    mousePulse(x, y);
  }, interval);
  return handle;
};

const syncState = (newState) => {
  Object.assign(clicks, newState);
  console.log(`[tediousservi] state update: ${clicks.count} clicks, status ${clicks.active}`);
};

export { mousePulse, streamSequence, syncState, clicks };