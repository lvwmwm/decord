// Module ID: 17583
// Function ID: 17584
// Name: arrayIncludes
// Dependencies: [17584]

// Module 17583 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 17584 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
