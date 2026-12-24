// Module ID: 16139
// Function ID: 16140
// Name: arrayIncludes
// Dependencies: [16140]

// Module 16139 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16140 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
