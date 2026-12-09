// Module ID: 15561
// Function ID: 15562
// Name: arrayIncludes
// Dependencies: [15562]

// Module 15561 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15562 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
