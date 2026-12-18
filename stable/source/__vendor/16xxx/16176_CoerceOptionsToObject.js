// Module ID: 16176
// Function ID: 16177
// Name: CoerceOptionsToObject
// Dependencies: [16177]
// Exports: CoerceOptionsToObject

// Module 16176 (CoerceOptionsToObject)
import ToString from "ToString" /* 16177 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
