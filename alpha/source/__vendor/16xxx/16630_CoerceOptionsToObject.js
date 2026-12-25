// Module ID: 16630
// Function ID: 16631
// Name: CoerceOptionsToObject
// Dependencies: [16631]
// Exports: CoerceOptionsToObject

// Module 16630 (CoerceOptionsToObject)
import ToString from "ToString" /* 16631 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
