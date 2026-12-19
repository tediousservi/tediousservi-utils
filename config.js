const fs = require('fs');
const path = require('path');

const DEFAULTS = {
  interval: 100,
  jitter: 0.05,
  hotkey: 'F6',
  mode: 'toggle'
};

const loadConfig = (configPath = './settings.json') => {
  try {
    const fullPath = path.resolve(configPath);
    if (!fs.existsSync(fullPath)) return { ...DEFAULTS, _source: 'defaults' };
    
    const raw = fs.readFileSync(fullPath, 'utf8');
    const userConfig = JSON.parse(raw);
    
    return Object.entries(DEFAULTS).reduce((acc, [key, val]) => {
      acc[key] = (userConfig[key] !== undefined) ? userConfig[key] : val;
      return acc;
    }, { _source: 'merged' });
  } catch (err) {
    return { ...DEFAULTS, _source: 'error_fallback', error: err.message };
  }
};

module.exports = { loadConfig };