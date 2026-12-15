/**
 * @typedef {Object} ClickCoordinates
 * @property {number} x - horizontal pixel position
 * @property {number} y - vertical pixel position
 */

/**
 * generates random jitter to bypass basic anti-bot heuristics
 * @param {number} base - the target coordinate
 * @param {number} range - the variance allowed
 * @returns {number} jittered coordinate
 */
const jitter = (base, range = 5) => base + (Math.random() * range * 2 - range);

/**
 * calculates sequential delay between rapid fire actions
 * @param {number} min - base ms delay
 * @param {number} variability - max deviation in ms
 * @returns {number} interval duration
 */
const getDynamicInterval = (min, variability = 50) => Math.floor(min + Math.random() * variability);

/**
 * performs coordinate normalization for screen scaling
 * @param {ClickCoordinates} pos - raw coordinates
 * @param {number} scale - device pixel ratio
 * @returns {ClickCoordinates} scaled position
 */
const normalize = (pos, scale) => ({
  x: Math.round(pos.x * scale),
  y: Math.round(pos.y * scale)
});

module.exports = {
  jitter,
  getDynamicInterval,
  normalize
};