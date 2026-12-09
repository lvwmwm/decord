// Module ID: 15563
// Function ID: 15564
// Name: arrayIncludes
// Dependencies: [15564]

// Module 15563 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15564 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
