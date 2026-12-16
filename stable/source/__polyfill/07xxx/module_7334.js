// Module ID: 7334
// Function ID: 7335
// Dependencies: [7335]
// Exports: getDistanceForDirection

// Module 7334
import _mod7335 from "module_7335" /* 7335 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7335;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
