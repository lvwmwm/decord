// Module ID: 15687
// Function ID: 15688
// Name: baseIndexOf
// Dependencies: [15688, 5462, 15689]

// Module 15687 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5462 */;
import strictIndexOf from "strictIndexOf" /* 15688 */;
import baseIsNaN from "baseIsNaN" /* 15689 */;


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
