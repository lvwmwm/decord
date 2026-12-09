// Module ID: 15603
// Function ID: 15604
// Name: arrayIncludes
// Dependencies: [15604]

// Module 15603 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15604 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
