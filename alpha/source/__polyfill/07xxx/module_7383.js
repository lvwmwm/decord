// Module ID: 7383
// Function ID: 7384
// Dependencies: [7384]
// Exports: getDistanceForDirection

// Module 7383
import _mod7384 from "module_7384" /* 7384 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7384;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
