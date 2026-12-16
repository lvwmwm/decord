// Module ID: 16045
// Function ID: 16046
// Name: CoerceOptionsToObject
// Dependencies: [16046]
// Exports: CoerceOptionsToObject

// Module 16045 (CoerceOptionsToObject)
import ToString from "ToString" /* 16046 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
