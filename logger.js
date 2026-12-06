const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const LOG_FILE = 'autoclicker.log';
const MAX_SIZE = 1024 * 1024;

const rotate = () => {
  if (fs.existsSync(LOG_FILE) && fs.statSync(LOG_FILE).size > MAX_SIZE) {
    const timestamp = Date.now();
    const archive = `${LOG_FILE}.${timestamp}.gz`;
    const data = fs.readFileSync(LOG_FILE);
    fs.writeFileSync(archive, zlib.gzipSync(data));
    fs.truncateSync(LOG_FILE, 0);
  }
};

const logger = {
  info: (msg) => {
    rotate();
    const entry = `[${new Date().toISOString()}] INFO: ${msg}\n`;
    fs.appendFileSync(LOG_FILE, entry);
  },
  error: (err) => {
    rotate();
    const entry = `[${new Date().toISOString()}] ERROR: ${err.stack || err}\n`;
    fs.appendFileSync(LOG_FILE, entry);
  }
};

module.exports = logger;