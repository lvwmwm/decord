// Module ID: 7433
// Function ID: 7434
// Dependencies: [7434]
// Exports: getDistanceForDirection

// Module 7433
import _mod7434 from "module_7434" /* 7434 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7434;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
