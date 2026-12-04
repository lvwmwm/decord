// Module ID: 17813
// Function ID: 17814
// Name: arrayIncludes
// Dependencies: [17814]

// Module 17813 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 17814 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
