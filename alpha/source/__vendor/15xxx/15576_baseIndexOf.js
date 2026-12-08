// Module ID: 15576
// Function ID: 15577
// Name: baseIndexOf
// Dependencies: [15577, 5412, 15578]

// Module 15576 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5412 */;
import strictIndexOf from "strictIndexOf" /* 15577 */;
import baseIsNaN from "baseIsNaN" /* 15578 */;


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
