// Module ID: 7459
// Function ID: 7460
// Dependencies: [7460]
// Exports: getDistanceForDirection

// Module 7459
import _mod7460 from "module_7460" /* 7460 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7460;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
