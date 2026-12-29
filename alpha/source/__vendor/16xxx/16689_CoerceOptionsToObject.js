// Module ID: 16689
// Function ID: 16690
// Name: CoerceOptionsToObject
// Dependencies: [16690]
// Exports: CoerceOptionsToObject

// Module 16689 (CoerceOptionsToObject)
import ToString from "ToString" /* 16690 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
