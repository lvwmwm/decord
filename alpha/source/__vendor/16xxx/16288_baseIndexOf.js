// Module ID: 16288
// Function ID: 16289
// Name: baseIndexOf
// Dependencies: [16289, 5614, 16290]

// Module 16288 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5614 */;
import strictIndexOf from "strictIndexOf" /* 16289 */;
import baseIsNaN from "baseIsNaN" /* 16290 */;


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
