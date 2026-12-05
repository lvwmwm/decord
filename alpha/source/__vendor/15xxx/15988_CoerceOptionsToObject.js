// Module ID: 15988
// Function ID: 15989
// Name: CoerceOptionsToObject
// Dependencies: [15989]
// Exports: CoerceOptionsToObject

// Module 15988 (CoerceOptionsToObject)
import ToString from "ToString" /* 15989 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
