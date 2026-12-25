// Module ID: 16140
// Function ID: 16141
// Name: arrayIncludes
// Dependencies: [16141]

// Module 16140 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16141 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
