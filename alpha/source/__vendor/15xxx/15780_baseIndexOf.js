// Module ID: 15780
// Function ID: 15781
// Name: baseIndexOf
// Dependencies: [15781, 5531, 15782]

// Module 15780 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5531 */;
import strictIndexOf from "strictIndexOf" /* 15781 */;
import baseIsNaN from "baseIsNaN" /* 15782 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  let tmp3Result;
  if (arg1 == arg1) {
    tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    const tmp3 = baseFindIndex;
    tmp3Result = tmp3(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};
