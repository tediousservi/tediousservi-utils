const generateJitter = (base, range = 0.15) => base * (1 + (Math.random() - 0.5) * range * 2);

const createMouseClicker = (robot) => ({
  perform: (x, y, delay = 100) => {
    robot.moveMouse(x, y);
    robot.mouseClick();
    return new Promise(resolve => setTimeout(resolve, generateJitter(delay)));
  }
});

const coordinateMapper = (points) => {
  let index = 0;
  return () => points[index++ % points.length];
};

const validateBounds = (x, y, screen) => 
  x >= 0 && x <= screen.width && y >= 0 && y <= screen.height;

const debounce = (fn, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), wait);
  };
};

const sleep = (ms) => new Promise(r => setTimeout(r, ms + Math.random() * 50));

module.exports = { 
  generateJitter, 
  createMouseClicker, 
  coordinateMapper, 
  validateBounds, 
  debounce, 
  sleep 
};