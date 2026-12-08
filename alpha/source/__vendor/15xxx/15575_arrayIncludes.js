// Module ID: 15575
// Function ID: 15576
// Name: arrayIncludes
// Dependencies: [15576]

// Module 15575 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15576 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
