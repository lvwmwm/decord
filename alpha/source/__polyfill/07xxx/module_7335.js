// Module ID: 7335
// Function ID: 7336
// Dependencies: [7336]
// Exports: getDistanceForDirection

// Module 7335
import _mod7336 from "module_7336" /* 7336 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7336;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
