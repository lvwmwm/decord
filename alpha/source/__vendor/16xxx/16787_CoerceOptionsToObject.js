// Module ID: 16787
// Function ID: 16788
// Name: CoerceOptionsToObject
// Dependencies: [16788]
// Exports: CoerceOptionsToObject

// Module 16787 (CoerceOptionsToObject)
import ToString from "ToString" /* 16788 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
