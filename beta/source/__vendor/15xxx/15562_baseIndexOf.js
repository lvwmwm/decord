// Module ID: 15562
// Function ID: 15563
// Name: baseIndexOf
// Dependencies: [15563, 5409, 15564]

// Module 15562 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5409 */;
import strictIndexOf from "strictIndexOf" /* 15563 */;
import baseIsNaN from "baseIsNaN" /* 15564 */;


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
