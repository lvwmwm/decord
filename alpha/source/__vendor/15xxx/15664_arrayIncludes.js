// Module ID: 15664
// Function ID: 15665
// Name: arrayIncludes
// Dependencies: [15665]

// Module 15664 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15665 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
