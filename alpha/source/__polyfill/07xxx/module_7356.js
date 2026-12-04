// Module ID: 7356
// Function ID: 7357
// Dependencies: [7357]
// Exports: getDistanceForDirection

// Module 7356
import _mod7357 from "module_7357" /* 7357 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7357;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
