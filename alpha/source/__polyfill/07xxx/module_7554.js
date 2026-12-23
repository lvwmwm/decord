// Module ID: 7554
// Function ID: 7555
// Dependencies: [7555]
// Exports: getDistanceForDirection

// Module 7554
import _mod7555 from "module_7555" /* 7555 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7555;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
