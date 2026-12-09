// Module ID: 15704
// Function ID: 15705
// Name: CoerceOptionsToObject
// Dependencies: [15705]
// Exports: CoerceOptionsToObject

// Module 15704 (CoerceOptionsToObject)
import ToString from "ToString" /* 15705 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
