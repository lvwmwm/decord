// Module ID: 15688
// Function ID: 15689
// Name: baseIndexOf
// Dependencies: [15689, 5462, 15690]

// Module 15688 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5462 */;
import strictIndexOf from "strictIndexOf" /* 15689 */;
import baseIsNaN from "baseIsNaN" /* 15690 */;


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
