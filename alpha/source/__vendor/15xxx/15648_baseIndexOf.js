// Module ID: 15648
// Function ID: 15649
// Name: baseIndexOf
// Dependencies: [15649, 5460, 15650]

// Module 15648 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5460 */;
import strictIndexOf from "strictIndexOf" /* 15649 */;
import baseIsNaN from "baseIsNaN" /* 15650 */;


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
