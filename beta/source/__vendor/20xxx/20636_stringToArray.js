// Module ID: 20636
// Function ID: 20637
// Name: stringToArray
// Dependencies: [20635, 20637, 20638]

// Module 20636 (stringToArray)
import hasUnicode from "hasUnicode" /* 20635 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20637)(arg0);
  } else {
    tmp3 = tmp(20638)(arg0);
  }
  return tmp3;
};
