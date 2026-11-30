const clickEvents = new Map();

const handler = {
  register: (id, fn, interval) => {
    if (clickEvents.has(id)) clearInterval(clickEvents.get(id));
    clickEvents.set(id, setInterval(fn, interval));
  },
  purge: (id) => {
    if (clickEvents.has(id)) {
      clearInterval(clickEvents.get(id));
      clickEvents.delete(id);
    }
  },
  flush: () => {
    clickEvents.forEach((_, id) => handler.purge(id));
  },
  get activeCount() {
    return clickEvents.size;
  }
};

export default Object.freeze(handler);