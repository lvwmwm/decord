// Module ID: 21224
// Function ID: 21225
// Name: stringToArray
// Dependencies: [21223, 21225, 21226]

// Module 21224 (stringToArray)
import hasUnicode from "hasUnicode" /* 21223 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21225)(arg0);
  } else {
    tmp3 = tmp(21226)(arg0);
  }
  return tmp3;
};
