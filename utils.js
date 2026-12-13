const validateClickSequence = (input) => {
  const schema = { x: 'number', y: 'number', delay: 'number' };
  return Object.keys(schema).every(key => 
    typeof input[key] === schema[key] && input[key] >= 0
  );
};

const sanitizeBounds = (val, max) => Math.max(0, Math.min(val, max));

const processClickLoop = (queue, bounds) => {
  const results = [];
  for (const action of queue) {
    if (!validateClickSequence(action)) {
      console.warn('Skipping malformed click entry:', action);
      continue;
    }
    
    const safeAction = {
      x: sanitizeBounds(action.x, bounds.width),
      y: sanitizeBounds(action.y, bounds.height),
      delay: action.delay
    };
    
    results.push(safeAction);
  }
  return results;
};

module.exports = { validateClickSequence, processClickLoop };