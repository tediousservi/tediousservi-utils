const fs = require('fs');
const path = require('path');
const os = require('os');

const LOG_DIR = path.join(os.homedir(), '.tediousservi', 'logs');
const MAX_SIZE = 1024 * 512;

if (!fs.existsSync(LOG_DIR)) fs.mkdirSync(LOG_DIR, { recursive: true });

const rotate = (filePath) => {
  if (fs.existsSync(filePath) && fs.statSync(filePath).size > MAX_SIZE) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    fs.renameSync(filePath, `${filePath}.${timestamp}.old`);
  }
};

const logger = (msg, level = 'INFO') => {
  const filePath = path.join(LOG_DIR, 'session.log');
  rotate(filePath);
  
  const entry = `[${new Date().toISOString()}] [${level}] ${msg}\n`;
  process.stdout.write(entry);
  fs.appendFileSync(filePath, entry);
};

module.exports = {
  info: (m) => logger(m, 'INFO'),
  error: (m) => logger(m, 'ERROR'),
  warn: (m) => logger(m, 'WARN')
};