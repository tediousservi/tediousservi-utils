const fs = require('fs');
const path = require('path');

const DEFAULTS = Object.freeze({
  cps: 15,
  jitter: 3,
  hotkey: 'F6',
  toggleMode: true,
  soundEnabled: false,
  targetProcess: 'notepad.exe'
});

function loadConfig(customPath) {
  const target = customPath || path.join(process.cwd(), 'tediousservi.json');
  let userConfig = {};
  
  try {
    if (fs.existsSync(target)) {
      userConfig = JSON.parse(fs.readFileSync(target, 'utf8'));
    }
  } catch (err) {
    process.emitWarning(`Failed to parse config at ${target}, falling back to defaults: ${err.message}`);
  }

  return new Proxy(Object.assign({}, DEFAULTS, userConfig), {
    set(target, prop, value) {
      if (!(prop in DEFAULTS)) {
        throw new TypeError(`Invalid configuration key: ${prop}`);
      }
      target[prop] = value;
      return true;
    }
  });
}

module.exports = { loadConfig, DEFAULTS };