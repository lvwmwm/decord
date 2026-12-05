// Module ID: 17898
// Function ID: 17899
// Name: arrayIncludes
// Dependencies: [17899]

// Module 17898 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 17899 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
