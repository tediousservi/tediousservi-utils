const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, 'logs');
const MAX_SIZE = 1024 * 1024 * 5;

if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR);

const rotate = (filePath) => {
  const archive = filePath.replace('.log', `.${Date.now()}.old.log`);
  fs.renameSync(filePath, archive);
};

const logger = (msg) => {
  const logPath = path.join(LOG_DIR, 'tedious.log');
  if (fs.existsSync(logPath) && fs.statSync(logPath).size > MAX_SIZE) {
    rotate(logPath);
  }
  
  const entry = `[${new Date().toISOString()}] ${msg}\n`;
  fs.appendFileSync(logPath, entry, 'utf8');
};

module.exports = {
  info: (msg) => logger(`INFO: ${msg}`),
  warn: (msg) => logger(`WARN: ${msg}`),
  error: (msg) => logger(`ERROR: ${msg}`)
};