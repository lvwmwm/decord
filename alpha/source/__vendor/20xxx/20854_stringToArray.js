// Module ID: 20854
// Function ID: 20855
// Name: stringToArray
// Dependencies: [20853, 20855, 20856]

// Module 20854 (stringToArray)
import hasUnicode from "hasUnicode" /* 20853 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20855)(arg0);
  } else {
    tmp3 = tmp(20856)(arg0);
  }
  return tmp3;
};
