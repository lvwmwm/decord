// Module ID: 17815
// Function ID: 17816
// Name: arrayIncludes
// Dependencies: [17816]

// Module 17815 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 17816 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
