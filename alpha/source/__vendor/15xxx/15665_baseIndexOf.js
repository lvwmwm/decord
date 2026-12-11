// Module ID: 15665
// Function ID: 15666
// Name: baseIndexOf
// Dependencies: [15666, 5464, 15667]

// Module 15665 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5464 */;
import strictIndexOf from "strictIndexOf" /* 15666 */;
import baseIsNaN from "baseIsNaN" /* 15667 */;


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
