// Module ID: 16429
// Function ID: 16430
// Name: CoerceOptionsToObject
// Dependencies: [16430]
// Exports: CoerceOptionsToObject

// Module 16429 (CoerceOptionsToObject)
import ToString from "ToString" /* 16430 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
