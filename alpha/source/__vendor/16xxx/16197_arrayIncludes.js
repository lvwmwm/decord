// Module ID: 16197
// Function ID: 16198
// Name: arrayIncludes
// Dependencies: [16198]

// Module 16197 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16198 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
