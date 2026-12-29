// Module ID: 7555
// Function ID: 7556
// Dependencies: [7556]
// Exports: getDistanceForDirection

// Module 7555
import _mod7556 from "module_7556" /* 7556 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7556;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
