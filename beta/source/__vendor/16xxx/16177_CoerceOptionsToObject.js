// Module ID: 16177
// Function ID: 16178
// Name: CoerceOptionsToObject
// Dependencies: [16178]
// Exports: CoerceOptionsToObject

// Module 16177 (CoerceOptionsToObject)
import ToString from "ToString" /* 16178 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
