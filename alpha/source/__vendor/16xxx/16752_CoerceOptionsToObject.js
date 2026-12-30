// Module ID: 16752
// Function ID: 16753
// Name: CoerceOptionsToObject
// Dependencies: [16753]
// Exports: CoerceOptionsToObject

// Module 16752 (CoerceOptionsToObject)
import ToString from "ToString" /* 16753 */;


export function CoerceOptionsToObject(arg0) {
  if (undefined === arg0) {
    const _Object = Object;
    return Object.create(null);
  } else {
    return ToString.ToObject(arg0);
  }
}
