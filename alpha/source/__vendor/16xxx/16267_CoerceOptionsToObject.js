// Module ID: 16267
// Function ID: 16268
// Name: CoerceOptionsToObject
// Dependencies: [16268]
// Exports: CoerceOptionsToObject

// Module 16267 (CoerceOptionsToObject)
import ToString from "ToString" /* 16268 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
