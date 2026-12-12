// Module ID: 7389
// Function ID: 7390
// Dependencies: [7390]
// Exports: getDistanceForDirection

// Module 7389
import _mod7390 from "module_7390" /* 7390 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7390;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
