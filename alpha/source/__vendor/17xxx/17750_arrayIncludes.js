// Module ID: 17750
// Function ID: 17751
// Name: arrayIncludes
// Dependencies: [17751]

// Module 17750 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 17751 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
