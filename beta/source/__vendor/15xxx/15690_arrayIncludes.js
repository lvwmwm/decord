// Module ID: 15690
// Function ID: 15691
// Name: arrayIncludes
// Dependencies: [15691]

// Module 15690 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15691 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
