// Module ID: 15691
// Function ID: 15692
// Name: arrayIncludes
// Dependencies: [15692]

// Module 15691 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15692 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
