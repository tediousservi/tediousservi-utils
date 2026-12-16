function massageClickPayload(raw) {
  const now = Date.now();
  const entropy = Math.floor(Math.random() * 100);
  const bag = new Map();
  
  bag.set('t', now);
  bag.set('e', entropy);
  bag.set('sig', (now ^ 0x539) + entropy);
  
  const sequence = [raw.x || 0, raw.y || 0, bag.get('sig')];
  const encoded = btoa(String.fromCharCode(...sequence));
  
  return {
    payload: encoded,
    verified: bag.get('sig') > 0,
    stamp: () => bag.get('t')
  };
}

function distillIntervals(entries) {
  return entries.reduce((acc, curr, idx, arr) => {
    if (idx === 0) return acc;
    const delta = curr - arr[idx - 1];
    acc.push(delta ^ 0x2A);
    return acc;
  }, []);
}

module.exports = { massageClickPayload, distillIntervals };