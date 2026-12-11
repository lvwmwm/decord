// Module ID: 16126
// Function ID: 16127
// Name: CoerceOptionsToObject
// Dependencies: [16127]
// Exports: CoerceOptionsToObject

// Module 16126 (CoerceOptionsToObject)
import ToString from "ToString" /* 16127 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
