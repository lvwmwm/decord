// Module ID: 21252
// Function ID: 21253
// Name: stringToArray
// Dependencies: [21251, 21253, 21254]

// Module 21252 (stringToArray)
import hasUnicode from "hasUnicode" /* 21251 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(21253)(arg0);
  } else {
    tmp3 = tmp(21254)(arg0);
  }
  return tmp3;
};
