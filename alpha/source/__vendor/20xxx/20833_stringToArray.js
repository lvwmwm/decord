// Module ID: 20833
// Function ID: 20834
// Name: stringToArray
// Dependencies: [20832, 20834, 20835]

// Module 20833 (stringToArray)
import hasUnicode from "hasUnicode" /* 20832 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20834)(arg0);
  } else {
    tmp3 = tmp(20835)(arg0);
  }
  return tmp3;
};
