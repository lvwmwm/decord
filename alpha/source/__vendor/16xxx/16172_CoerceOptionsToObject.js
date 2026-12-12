// Module ID: 16172
// Function ID: 16173
// Name: CoerceOptionsToObject
// Dependencies: [16173]
// Exports: CoerceOptionsToObject

// Module 16172 (CoerceOptionsToObject)
import ToString from "ToString" /* 16173 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
