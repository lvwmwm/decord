// Module ID: 16128
// Function ID: 16129
// Name: baseIndexOf
// Dependencies: [16129, 5611, 16130]

// Module 16128 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5611 */;
import strictIndexOf from "strictIndexOf" /* 16129 */;
import baseIsNaN from "baseIsNaN" /* 16130 */;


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
