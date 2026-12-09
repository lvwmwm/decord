// Module ID: 16084
// Function ID: 16085
// Name: CoerceOptionsToObject
// Dependencies: [16085]
// Exports: CoerceOptionsToObject

// Module 16084 (CoerceOptionsToObject)
import ToString from "ToString" /* 16085 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
