// Module ID: 7358
// Function ID: 7359
// Dependencies: [7359]
// Exports: getDistanceForDirection

// Module 7358
import _mod7359 from "module_7359" /* 7359 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7359;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
