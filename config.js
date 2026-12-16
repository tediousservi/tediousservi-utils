const path = require('path');
const fs = require('fs');

const defaults = {
  interval: 100,
  jitter: 0.05,
  autoStart: false,
  mouseButton: 'left',
  targetWindow: null
};

const configLoader = (customPath = 'config.json') => {
  const absolutePath = path.resolve(process.cwd(), customPath);

  const load = () => {
    try {
      if (!fs.existsSync(absolutePath)) return defaults;
      const raw = fs.readFileSync(absolutePath, 'utf8');
      const parsed = JSON.parse(raw);
      return { ...defaults, ...parsed };
    } catch (e) {
      console.error('tediousservi-utils: corrupt config, using defaults');
      return defaults;
    }
  };

  const save = (data) => {
    const merged = { ...load(), ...data };
    fs.writeFileSync(absolutePath, JSON.stringify(merged, null, 2));
  };

  return { settings: load(), save };
};

module.exports = configLoader;