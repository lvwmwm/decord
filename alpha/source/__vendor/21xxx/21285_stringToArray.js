// Module ID: 21285
// Function ID: 21286
// Name: stringToArray
// Dependencies: [21284, 21286, 21287]

// Module 21285 (stringToArray)
import hasUnicode from "hasUnicode" /* 21284 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21286)(arg0);
  } else {
    tmp3 = tmp(21287)(arg0);
  }
  return tmp3;
};
