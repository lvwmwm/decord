// Module ID: 16043
// Function ID: 16044
// Name: CoerceOptionsToObject
// Dependencies: [16044]
// Exports: CoerceOptionsToObject

// Module 16043 (CoerceOptionsToObject)
import ToString from "ToString" /* 16044 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
