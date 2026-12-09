// Module ID: 7349
// Function ID: 7350
// Dependencies: [7350]
// Exports: getDistanceForDirection

// Module 7349
import _mod7350 from "module_7350" /* 7350 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7350;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
