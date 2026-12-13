const fs = require('fs');
const path = require('path');

const LOG_FILE = 'autoclicker.log';
const MAX_SIZE = 1024 * 512;

const rotate = () => {
  if (fs.existsSync(LOG_FILE) && fs.statSync(LOG_FILE).size > MAX_SIZE) {
    const backup = `${LOG_FILE}.${Date.now()}.bak`;
    fs.renameSync(LOG_FILE, backup);
  }
};

const logger = {
  log: (msg) => {
    rotate();
    const entry = `[${new Date().toISOString()}] ${msg}\n`;
    process.stdout.write(entry);
    fs.appendFileSync(LOG_FILE, entry);
  },
  err: (msg) => {
    logger.log(`[ERROR] ${msg}`);
  }
};

module.exports = logger;