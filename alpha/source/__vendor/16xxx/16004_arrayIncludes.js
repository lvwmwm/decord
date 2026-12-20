// Module ID: 16004
// Function ID: 16005
// Name: arrayIncludes
// Dependencies: [16005]

// Module 16004 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16005 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
