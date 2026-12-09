// Module ID: 20722
// Function ID: 20723
// Name: stringToArray
// Dependencies: [20721, 20723, 20724]

// Module 20722 (stringToArray)
import hasUnicode from "hasUnicode" /* 20721 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20723)(arg0);
  } else {
    tmp3 = tmp(20724)(arg0);
  }
  return tmp3;
};
