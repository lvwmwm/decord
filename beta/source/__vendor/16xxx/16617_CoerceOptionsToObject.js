// Module ID: 16617
// Function ID: 16618
// Name: CoerceOptionsToObject
// Dependencies: [16618]
// Exports: CoerceOptionsToObject

// Module 16617 (CoerceOptionsToObject)
import ToString from "ToString" /* 16618 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
