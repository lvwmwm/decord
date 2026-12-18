// Module ID: 7484
// Function ID: 7485
// Dependencies: [7485]
// Exports: getDistanceForDirection

// Module 7484
import _mod7485 from "module_7485" /* 7485 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7485;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
