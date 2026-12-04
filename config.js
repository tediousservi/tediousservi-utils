const fs = require('fs');
const path = require('path');

const DEFAULTS = {
  interval: 100,
  jitter: 0.15,
  hotkey: 'F6',
  autoLaunch: false
};

const loadConfig = (filePath = 'config.json') => {
  try {
    const fullPath = path.resolve(process.cwd(), filePath);
    if (!fs.existsSync(fullPath)) return { ...DEFAULTS, _isDefault: true };
    
    const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    const config = { ...DEFAULTS, ...data };
    
    Object.defineProperty(config, '_raw', {
      value: data,
      enumerable: false
    });
    
    return config;
  } catch (err) {
    console.error('Config parsing failure, falling back:', err.message);
    return { ...DEFAULTS, _error: true };
  }
};

const persist = (config, filePath = 'config.json') => {
  const data = JSON.stringify(config, null, 2);
  fs.writeFileSync(path.resolve(process.cwd(), filePath), data);
};

module.exports = { loadConfig, persist };