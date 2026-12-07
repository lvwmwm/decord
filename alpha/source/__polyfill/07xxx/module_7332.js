// Module ID: 7332
// Function ID: 7333
// Dependencies: [7333]
// Exports: getDistanceForDirection

// Module 7332
import _mod7333 from "module_7333" /* 7333 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7333;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
