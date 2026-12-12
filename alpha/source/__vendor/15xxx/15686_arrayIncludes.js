// Module ID: 15686
// Function ID: 15687
// Name: arrayIncludes
// Dependencies: [15687]

// Module 15686 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15687 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
