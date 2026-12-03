// Module ID: 20754
// Function ID: 20755
// Name: stringToArray
// Dependencies: [20753, 20755, 20756]

// Module 20754 (stringToArray)
import hasUnicode from "hasUnicode" /* 20753 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20755)(arg0);
  } else {
    tmp3 = tmp(20756)(arg0);
  }
  return tmp3;
};
