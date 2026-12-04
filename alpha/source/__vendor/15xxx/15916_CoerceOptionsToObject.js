// Module ID: 15916
// Function ID: 15917
// Name: CoerceOptionsToObject
// Dependencies: [15917]
// Exports: CoerceOptionsToObject

// Module 15916 (CoerceOptionsToObject)
import ToString from "ToString" /* 15917 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
