// Module ID: 16773
// Function ID: 16774
// Name: CoerceOptionsToObject
// Dependencies: [16774]
// Exports: CoerceOptionsToObject

// Module 16773 (CoerceOptionsToObject)
import ToString from "ToString" /* 16774 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
