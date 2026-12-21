// Module ID: 16010
// Function ID: 16011
// Name: baseIndexOf
// Dependencies: [16011, 5514, 16012]

// Module 16010 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5514 */;
import strictIndexOf from "strictIndexOf" /* 16011 */;
import baseIsNaN from "baseIsNaN" /* 16012 */;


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
