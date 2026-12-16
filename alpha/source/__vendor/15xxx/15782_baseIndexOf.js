// Module ID: 15782
// Function ID: 15783
// Name: baseIndexOf
// Dependencies: [15783, 5531, 15784]

// Module 15782 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5531 */;
import strictIndexOf from "strictIndexOf" /* 15783 */;
import baseIsNaN from "baseIsNaN" /* 15784 */;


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
