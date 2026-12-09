const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const clickAt = (x, y) => {
  const el = document.elementFromPoint(x, y);
  if (el) el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
};

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);

const jitter = (base, range) => base + randomInt(-range, range);

const repeatAction = async (fn, iterations, interval) => {
  for (let i = 0; i < iterations; i++) {
    await fn();
    await delay(interval);
  }
};

const getCoordinates = (element) => {
  const rect = element.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
};

const batchClick = (elements) => {
  elements.forEach((el) => {
    const { x, y } = getCoordinates(el);
    clickAt(x, y);
  });
};

export { delay, clickAt, randomInt, jitter, repeatAction, getCoordinates, batchClick };