// Module ID: 7552
// Function ID: 7553
// Dependencies: [7553]
// Exports: getDistanceForDirection

// Module 7552
import _mod7553 from "module_7553" /* 7553 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7553;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
