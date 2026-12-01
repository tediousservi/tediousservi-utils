const fs = require('fs');
const path = require('path');

const DEFAULTS = {
  interval: 100,
  jitter: 0.05,
  button: 'left',
  maxClicks: 0
};

const loadConfig = (filePath = 'config.json') => {
  try {
    const fullPath = path.resolve(process.cwd(), filePath);
    if (!fs.existsSync(fullPath)) return { ...DEFAULTS };
    
    const raw = fs.readFileSync(fullPath, 'utf8');
    const userConfig = JSON.parse(raw);
    
    return Object.keys(DEFAULTS).reduce((acc, key) => {
      acc[key] = userConfig.hasOwnProperty(key) ? userConfig[key] : DEFAULTS[key];
      return acc;
    }, {});
  } catch (err) {
    process.stderr.write('config read error: falling back to defaults\n');
    return { ...DEFAULTS };
  }
};

module.exports = { loadConfig };