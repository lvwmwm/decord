// Module ID: 15781
// Function ID: 15782
// Name: arrayIncludes
// Dependencies: [15782]

// Module 15781 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15782 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
