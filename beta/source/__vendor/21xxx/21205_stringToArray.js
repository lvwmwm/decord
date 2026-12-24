// Module ID: 21205
// Function ID: 21206
// Name: stringToArray
// Dependencies: [21204, 21206, 21207]

// Module 21205 (stringToArray)
import hasUnicode from "hasUnicode" /* 21204 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21206)(arg0);
  } else {
    tmp3 = tmp(21207)(arg0);
  }
  return tmp3;
};
