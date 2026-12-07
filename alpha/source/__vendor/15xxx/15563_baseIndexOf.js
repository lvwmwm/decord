// Module ID: 15563
// Function ID: 15564
// Name: baseIndexOf
// Dependencies: [15564, 5409, 15565]

// Module 15563 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5409 */;
import strictIndexOf from "strictIndexOf" /* 15564 */;
import baseIsNaN from "baseIsNaN" /* 15565 */;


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
