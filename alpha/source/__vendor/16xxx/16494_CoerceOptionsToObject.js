// Module ID: 16494
// Function ID: 16495
// Name: CoerceOptionsToObject
// Dependencies: [16495]
// Exports: CoerceOptionsToObject

// Module 16494 (CoerceOptionsToObject)
import ToString from "ToString" /* 16495 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
