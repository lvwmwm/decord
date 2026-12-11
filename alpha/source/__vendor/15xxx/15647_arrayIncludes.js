// Module ID: 15647
// Function ID: 15648
// Name: arrayIncludes
// Dependencies: [15648]

// Module 15647 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15648 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
