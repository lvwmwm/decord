// Module ID: 16173
// Function ID: 16174
// Name: CoerceOptionsToObject
// Dependencies: [16174]
// Exports: CoerceOptionsToObject

// Module 16173 (CoerceOptionsToObject)
import ToString from "ToString" /* 16174 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
