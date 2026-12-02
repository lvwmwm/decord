// Module ID: 20262
// Function ID: 20263
// Name: stringToArray
// Dependencies: [20261, 20263, 20264]

// Module 20262 (stringToArray)
import hasUnicode from "hasUnicode" /* 20261 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20263)(arg0);
  } else {
    tmp3 = tmp(20264)(arg0);
  }
  return tmp3;
};
