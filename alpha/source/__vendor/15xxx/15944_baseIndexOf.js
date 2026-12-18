// Module ID: 15944
// Function ID: 15945
// Name: baseIndexOf
// Dependencies: [15945, 5542, 15946]

// Module 15944 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5542 */;
import strictIndexOf from "strictIndexOf" /* 15945 */;
import baseIsNaN from "baseIsNaN" /* 15946 */;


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
