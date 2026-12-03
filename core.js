const clicks = new Map();
const jitter = (ms, range = 50) => ms + Math.floor(Math.random() * range);

const executeSequence = async (elements, interval) => {
  for (const el of elements) {
    await new Promise(r => setTimeout(r, jitter(interval)));
    el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
};

const tracker = {
  start: (id) => clicks.set(id, Date.now()),
  stop: (id) => {
    const duration = Date.now() - (clicks.get(id) || Date.now());
    clicks.delete(id);
    return duration;
  }
};

const findBySelector = (query) => Array.from(document.querySelectorAll(query));

const toggleLock = (state) => {
  Object.defineProperty(window, '_lock', {
    value: state,
    writable: false,
    configurable: true
  });
};

export { executeSequence, tracker, findBySelector, toggleLock };