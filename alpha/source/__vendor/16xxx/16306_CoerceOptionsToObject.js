// Module ID: 16306
// Function ID: 16307
// Name: CoerceOptionsToObject
// Dependencies: [16307]
// Exports: CoerceOptionsToObject

// Module 16306 (CoerceOptionsToObject)
import ToString from "ToString" /* 16307 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
