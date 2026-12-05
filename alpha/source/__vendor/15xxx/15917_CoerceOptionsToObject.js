// Module ID: 15917
// Function ID: 15918
// Name: CoerceOptionsToObject
// Dependencies: [15918]
// Exports: CoerceOptionsToObject

// Module 15917 (CoerceOptionsToObject)
import ToString from "ToString" /* 15918 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
