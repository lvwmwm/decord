// Module ID: 16287
// Function ID: 16288
// Name: arrayIncludes
// Dependencies: [16288]

// Module 16287 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16288 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
