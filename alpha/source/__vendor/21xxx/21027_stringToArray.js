// Module ID: 21027
// Function ID: 21028
// Name: stringToArray
// Dependencies: [21026, 21028, 21029]

// Module 21027 (stringToArray)
import hasUnicode from "hasUnicode" /* 21026 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21028)(arg0);
  } else {
    tmp3 = tmp(21029)(arg0);
  }
  return tmp3;
};
