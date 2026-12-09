// Module ID: 15604
// Function ID: 15605
// Name: baseIndexOf
// Dependencies: [15605, 5426, 15606]

// Module 15604 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5426 */;
import strictIndexOf from "strictIndexOf" /* 15605 */;
import baseIsNaN from "baseIsNaN" /* 15606 */;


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
