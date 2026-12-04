// Module ID: 20826
// Function ID: 20827
// Name: stringToArray
// Dependencies: [20825, 20827, 20828]

// Module 20826 (stringToArray)
import hasUnicode from "hasUnicode" /* 20825 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20827)(arg0);
  } else {
    tmp3 = tmp(20828)(arg0);
  }
  return tmp3;
};
