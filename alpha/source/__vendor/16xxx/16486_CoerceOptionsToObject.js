// Module ID: 16486
// Function ID: 16487
// Name: CoerceOptionsToObject
// Dependencies: [16487]
// Exports: CoerceOptionsToObject

// Module 16486 (CoerceOptionsToObject)
import ToString from "ToString" /* 16487 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
