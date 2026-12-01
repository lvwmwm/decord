// Module ID: 15646
// Function ID: 15647
// Name: CoerceOptionsToObject
// Dependencies: [15647]
// Exports: CoerceOptionsToObject

// Module 15646 (CoerceOptionsToObject)
import ToString from "ToString" /* 15647 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
