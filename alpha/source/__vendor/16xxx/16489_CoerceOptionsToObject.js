// Module ID: 16489
// Function ID: 16490
// Name: CoerceOptionsToObject
// Dependencies: [16490]
// Exports: CoerceOptionsToObject

// Module 16489 (CoerceOptionsToObject)
import ToString from "ToString" /* 16490 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
