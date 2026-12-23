// Module ID: 16619
// Function ID: 16620
// Name: CoerceOptionsToObject
// Dependencies: [16620]
// Exports: CoerceOptionsToObject

// Module 16619 (CoerceOptionsToObject)
import ToString from "ToString" /* 16620 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
