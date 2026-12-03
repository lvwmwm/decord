// Module ID: 7291
// Function ID: 7292
// Dependencies: [7292]
// Exports: getDistanceForDirection

// Module 7291
import _mod7292 from "module_7292" /* 7292 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7292;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
