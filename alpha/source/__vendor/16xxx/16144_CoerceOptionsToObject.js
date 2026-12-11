// Module ID: 16144
// Function ID: 16145
// Name: CoerceOptionsToObject
// Dependencies: [16145]
// Exports: CoerceOptionsToObject

// Module 16144 (CoerceOptionsToObject)
import ToString from "ToString" /* 16145 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
