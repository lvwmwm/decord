// Module ID: 21278
// Function ID: 21279
// Name: stringToArray
// Dependencies: [21277, 21279, 21280]

// Module 21278 (stringToArray)
import hasUnicode from "hasUnicode" /* 21277 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21279)(arg0);
  } else {
    tmp3 = tmp(21280)(arg0);
  }
  return tmp3;
};
