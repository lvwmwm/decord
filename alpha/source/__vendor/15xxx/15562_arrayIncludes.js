// Module ID: 15562
// Function ID: 15563
// Name: arrayIncludes
// Dependencies: [15563]

// Module 15562 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15563 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
