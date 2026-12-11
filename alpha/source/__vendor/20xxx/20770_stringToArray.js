// Module ID: 20770
// Function ID: 20771
// Name: stringToArray
// Dependencies: [20769, 20771, 20772]

// Module 20770 (stringToArray)
import hasUnicode from "hasUnicode" /* 20769 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20771)(arg0);
  } else {
    tmp3 = tmp(20772)(arg0);
  }
  return tmp3;
};
