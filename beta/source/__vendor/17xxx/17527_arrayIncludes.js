// Module ID: 17527
// Function ID: 17528
// Name: arrayIncludes
// Dependencies: [17528]

// Module 17527 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 17528 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
