// Module ID: 15848
// Function ID: 15849
// Name: CoerceOptionsToObject
// Dependencies: [15849]
// Exports: CoerceOptionsToObject

// Module 15848 (CoerceOptionsToObject)
import ToString from "ToString" /* 15849 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
