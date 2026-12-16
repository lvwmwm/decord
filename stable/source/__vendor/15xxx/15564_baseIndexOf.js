// Module ID: 15564
// Function ID: 15565
// Name: baseIndexOf
// Dependencies: [15565, 5411, 15566]

// Module 15564 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5411 */;
import strictIndexOf from "strictIndexOf" /* 15565 */;
import baseIsNaN from "baseIsNaN" /* 15566 */;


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
