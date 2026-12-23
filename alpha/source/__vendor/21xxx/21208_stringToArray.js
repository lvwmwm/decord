// Module ID: 21208
// Function ID: 21209
// Name: stringToArray
// Dependencies: [21207, 21209, 21210]

// Module 21208 (stringToArray)
import hasUnicode from "hasUnicode" /* 21207 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21209)(arg0);
  } else {
    tmp3 = tmp(21210)(arg0);
  }
  return tmp3;
};
