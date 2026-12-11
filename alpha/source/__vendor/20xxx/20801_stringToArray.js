// Module ID: 20801
// Function ID: 20802
// Name: stringToArray
// Dependencies: [20800, 20802, 20803]

// Module 20801 (stringToArray)
import hasUnicode from "hasUnicode" /* 20800 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20802)(arg0);
  } else {
    tmp3 = tmp(20803)(arg0);
  }
  return tmp3;
};
