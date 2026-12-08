const fs = require('fs');
const path = require('path');

const defaults = {
  interval: 100,
  jitter: 5,
  button: 'left',
  headless: false
};

const merge = (target, source) => {
  Object.keys(source).forEach(key => {
    if (source[key] instanceof Object && !Array.isArray(source[key])) {
      Object.assign(source[key], merge(target[key] || {}, source[key]));
    }
  });
  return { ...target, ...source };
};

const loadConfig = (configPath = 'config.json') => {
  try {
    const raw = fs.readFileSync(path.resolve(configPath), 'utf8');
    const userConfig = JSON.parse(raw);
    return merge(defaults, userConfig);
  } catch (err) {
    return { ...defaults, _warning: 'using defaults due to missing config' };
  }
};

module.exports = { loadConfig };