// Module ID: 21071
// Function ID: 21072
// Name: stringToArray
// Dependencies: [21070, 21072, 21073]

// Module 21071 (stringToArray)
import hasUnicode from "hasUnicode" /* 21070 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21072)(arg0);
  } else {
    tmp3 = tmp(21073)(arg0);
  }
  return tmp3;
};
