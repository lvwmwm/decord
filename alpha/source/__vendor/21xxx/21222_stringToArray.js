// Module ID: 21222
// Function ID: 21223
// Name: stringToArray
// Dependencies: [21221, 21223, 21224]

// Module 21222 (stringToArray)
import hasUnicode from "hasUnicode" /* 21221 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21223)(arg0);
  } else {
    tmp3 = tmp(21224)(arg0);
  }
  return tmp3;
};
