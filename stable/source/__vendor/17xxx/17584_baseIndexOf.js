// Module ID: 17584
// Function ID: 17585
// Name: baseIndexOf
// Dependencies: [17585, 5892, 17586]

// Module 17584 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5892 */;
import strictIndexOf from "strictIndexOf" /* 17585 */;
import baseIsNaN from "baseIsNaN" /* 17586 */;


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
