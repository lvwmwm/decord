// Module ID: 15943
// Function ID: 15944
// Name: arrayIncludes
// Dependencies: [15944]

// Module 15943 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15944 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
