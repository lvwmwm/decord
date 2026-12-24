// Module ID: 16629
// Function ID: 16630
// Name: CoerceOptionsToObject
// Dependencies: [16630]
// Exports: CoerceOptionsToObject

// Module 16629 (CoerceOptionsToObject)
import ToString from "ToString" /* 16630 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
