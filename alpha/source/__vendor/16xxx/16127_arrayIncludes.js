// Module ID: 16127
// Function ID: 16128
// Name: arrayIncludes
// Dependencies: [16128]

// Module 16127 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16128 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
