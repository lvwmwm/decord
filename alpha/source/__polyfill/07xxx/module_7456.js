// Module ID: 7456
// Function ID: 7457
// Dependencies: [7457]
// Exports: getDistanceForDirection

// Module 7456
import _mod7457 from "module_7457" /* 7457 */;


export function getDistanceForDirection(layout, gestureDirection, arg2) {
  const obj = _mod7457;
  const invertedMultiplier = obj.getInvertedMultiplier(gestureDirection, arg2);
  if ("vertical" !== gestureDirection) {
    if ("vertical-inverted" !== gestureDirection) {
      return layout.width * invertedMultiplier;
    }
  }
  return layout.height * invertedMultiplier;
}
