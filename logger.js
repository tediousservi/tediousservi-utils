const chalk = require('chalk');

const LEVELS = {
  INFO: { color: 'blue', tag: '[LOG]' },
  WARN: { color: 'yellow', tag: '[WARN]' },
  ERROR: { color: 'red', tag: '[FAIL]' },
  CLICK: { color: 'magenta', tag: '[CLICK]' }
};

class Logger {
  constructor(scope = 'core') {
    this.scope = scope.toUpperCase();
  }

  #format(level, message) {
    const meta = LEVELS[level];
    return `${chalk.gray(new Date().toLocaleTimeString())} ${chalk[meta.color](meta.tag)} ${chalk.white(`[${this.scope}]`)} ${message}`;
  }

  info(msg) { console.log(this.#format('INFO', msg)); }
  warn(msg) { console.warn(this.#format('WARN', msg)); }
  error(msg) { console.error(this.#format('ERROR', msg)); }
  click(coords) { console.log(this.#format('CLICK', `target: ${coords.x},${coords.y}`)); }
}

module.exports = Logger;