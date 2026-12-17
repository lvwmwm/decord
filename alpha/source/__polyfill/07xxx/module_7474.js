// Module ID: 7474
// Function ID: 7475
// Dependencies: [7475]
// Exports: getDistanceForDirection

// Module 7474
import _mod7475 from "module_7475" /* 7475 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7475;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
