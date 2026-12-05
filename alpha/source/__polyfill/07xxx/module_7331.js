// Module ID: 7331
// Function ID: 7332
// Dependencies: [7332]
// Exports: getDistanceForDirection

// Module 7331
import _mod7332 from "module_7332" /* 7332 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7332;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
