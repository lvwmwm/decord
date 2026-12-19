// Module ID: 16001
// Function ID: 16002
// Name: arrayIncludes
// Dependencies: [16002]

// Module 16001 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16002 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
