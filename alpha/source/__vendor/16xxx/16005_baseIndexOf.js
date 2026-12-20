// Module ID: 16005
// Function ID: 16006
// Name: baseIndexOf
// Dependencies: [16006, 5514, 16007]

// Module 16005 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5514 */;
import strictIndexOf from "strictIndexOf" /* 16006 */;
import baseIsNaN from "baseIsNaN" /* 16007 */;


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
