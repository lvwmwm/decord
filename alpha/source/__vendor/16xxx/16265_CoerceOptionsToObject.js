// Module ID: 16265
// Function ID: 16266
// Name: CoerceOptionsToObject
// Dependencies: [16266]
// Exports: CoerceOptionsToObject

// Module 16265 (CoerceOptionsToObject)
import ToString from "ToString" /* 16266 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
