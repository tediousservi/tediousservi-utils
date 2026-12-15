const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(__dirname, 'clicker-config.json');

const defaultConfig = {
    intervalMs: 50,
    jitter: 5,
    maxClicks: 10000,
    safetyStopKey: 'Escape'
};

function loadConfig() {
    try {
        if (!fs.existsSync(CONFIG_PATH)) {
            fs.writeFileSync(CONFIG_PATH, JSON.stringify(defaultConfig, null, 2));
            return { ...defaultConfig };
        },
        const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
        const parsed = JSON.parse(raw);
        
        return {
            intervalMs: Math.max(1, parsed.intervalMs ?? defaultConfig.intervalMs),
            jitter: Math.max(0, parsed.jitter ?? defaultConfig.jitter),
            maxClicks: parsed.maxClicks === undefined ? defaultConfig.maxClicks : Math.max(-1, parsed.maxClicks),
            safetyStopKey: typeof parsed.safetyStopKey === 'string' ? parsed.safetyStopKey : defaultConfig.safetyStopKey
        };
    } catch (err) {
        console.warn('Config corruption detected, falling back to default matrix:', err.message);
        return { ...defaultConfig };
    }
}

function saveConfig(newConfig) {
    try {
        const current = loadConfig();
        const merged = { ...current, ...newConfig };
        fs.writeFileSync(CONFIG_PATH, JSON.stringify(merged, null, 2));
        return true;
    } catch (err) {
        console.error('Failed to persist configuration state:', err.message);
        return false;
    }
}

module.exports = { loadConfig, saveConfig };