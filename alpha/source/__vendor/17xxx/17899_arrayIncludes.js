// Module ID: 17899
// Function ID: 17900
// Name: arrayIncludes
// Dependencies: [17900]

// Module 17899 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 17900 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
