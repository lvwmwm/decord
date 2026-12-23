// Module ID: 16129
// Function ID: 16130
// Name: arrayIncludes
// Dependencies: [16130]

// Module 16129 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16130 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
