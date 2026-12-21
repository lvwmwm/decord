// Module ID: 16009
// Function ID: 16010
// Name: arrayIncludes
// Dependencies: [16010]

// Module 16009 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16010 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
