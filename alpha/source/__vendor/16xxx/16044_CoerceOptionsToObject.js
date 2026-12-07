// Module ID: 16044
// Function ID: 16045
// Name: CoerceOptionsToObject
// Dependencies: [16045]
// Exports: CoerceOptionsToObject

// Module 16044 (CoerceOptionsToObject)
import ToString from "ToString" /* 16045 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
