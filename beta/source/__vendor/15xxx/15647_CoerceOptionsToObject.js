// Module ID: 15647
// Function ID: 15648
// Name: CoerceOptionsToObject
// Dependencies: [15648]
// Exports: CoerceOptionsToObject

// Module 15647 (CoerceOptionsToObject)
import ToString from "ToString" /* 15648 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
