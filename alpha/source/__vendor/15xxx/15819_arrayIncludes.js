// Module ID: 15819
// Function ID: 15820
// Name: arrayIncludes
// Dependencies: [15820]

// Module 15819 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15820 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
