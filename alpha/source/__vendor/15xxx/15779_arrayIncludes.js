// Module ID: 15779
// Function ID: 15780
// Name: arrayIncludes
// Dependencies: [15780]

// Module 15779 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 15780 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  const tmp = num && baseIndexOf(arg0, arg1, 0) > -1;
  return tmp;
};
