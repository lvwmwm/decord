// Module ID: 16638
// Function ID: 16639
// Name: CoerceOptionsToObject
// Dependencies: [16639]
// Exports: CoerceOptionsToObject

// Module 16638 (CoerceOptionsToObject)
import ToString from "ToString" /* 16639 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
