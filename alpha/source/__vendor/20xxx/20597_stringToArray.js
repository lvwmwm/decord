// Module ID: 20597
// Function ID: 20598
// Name: stringToArray
// Dependencies: [20596, 20598, 20599]

// Module 20597 (stringToArray)
import hasUnicode from "hasUnicode" /* 20596 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20598)(arg0);
  } else {
    tmp3 = tmp(20599)(arg0);
  }
  return tmp3;
};
