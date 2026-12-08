// Module ID: 16057
// Function ID: 16058
// Name: CoerceOptionsToObject
// Dependencies: [16058]
// Exports: CoerceOptionsToObject

// Module 16057 (CoerceOptionsToObject)
import ToString from "ToString" /* 16058 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
