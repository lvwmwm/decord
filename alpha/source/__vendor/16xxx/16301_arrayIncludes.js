// Module ID: 16301
// Function ID: 16302
// Name: arrayIncludes
// Dependencies: [16302]

// Module 16301 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16302 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
