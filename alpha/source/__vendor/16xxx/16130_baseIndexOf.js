// Module ID: 16130
// Function ID: 16131
// Name: baseIndexOf
// Dependencies: [16131, 5613, 16132]

// Module 16130 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5613 */;
import strictIndexOf from "strictIndexOf" /* 16131 */;
import baseIsNaN from "baseIsNaN" /* 16132 */;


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
