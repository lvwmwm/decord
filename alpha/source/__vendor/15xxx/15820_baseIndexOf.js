// Module ID: 15820
// Function ID: 15821
// Name: baseIndexOf
// Dependencies: [15821, 5537, 15822]

// Module 15820 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5537 */;
import strictIndexOf from "strictIndexOf" /* 15821 */;
import baseIsNaN from "baseIsNaN" /* 15822 */;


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
