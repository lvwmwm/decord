// Module ID: 21223
// Function ID: 21224
// Name: stringToArray
// Dependencies: [21222, 21224, 21225]

// Module 21223 (stringToArray)
import hasUnicode from "hasUnicode" /* 21222 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21224)(arg0);
  } else {
    tmp3 = tmp(21225)(arg0);
  }
  return tmp3;
};
