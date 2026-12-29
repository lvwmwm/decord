// Module ID: 16198
// Function ID: 16199
// Name: baseIndexOf
// Dependencies: [16199, 5614, 16200]

// Module 16198 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5614 */;
import strictIndexOf from "strictIndexOf" /* 16199 */;
import baseIsNaN from "baseIsNaN" /* 16200 */;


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
