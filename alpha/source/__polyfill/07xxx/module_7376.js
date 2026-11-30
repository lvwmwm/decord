// Module ID: 7376
// Function ID: 7377
// Dependencies: [7377]
// Exports: getDistanceForDirection

// Module 7376
import _mod7377 from "module_7377" /* 7377 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7377;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
