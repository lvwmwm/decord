// Module ID: 20846
// Function ID: 20847
// Name: stringToArray
// Dependencies: [20845, 20847, 20848]

// Module 20846 (stringToArray)
import hasUnicode from "hasUnicode" /* 20845 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20847)(arg0);
  } else {
    tmp3 = tmp(20848)(arg0);
  }
  return tmp3;
};
