// Module ID: 7388
// Function ID: 7389
// Dependencies: [7389]
// Exports: getDistanceForDirection

// Module 7388
import _mod7389 from "module_7389" /* 7389 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7389;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
