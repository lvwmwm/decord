// Module ID: 21078
// Function ID: 21079
// Name: stringToArray
// Dependencies: [21077, 21079, 21080]

// Module 21078 (stringToArray)
import hasUnicode from "hasUnicode" /* 21077 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21079)(arg0);
  } else {
    tmp3 = tmp(21080)(arg0);
  }
  return tmp3;
};
