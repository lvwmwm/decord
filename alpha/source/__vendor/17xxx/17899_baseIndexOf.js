// Module ID: 17899
// Function ID: 17900
// Name: baseIndexOf
// Dependencies: [17900, 5409, 17901]

// Module 17899 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5409 */;
import strictIndexOf from "strictIndexOf" /* 17900 */;
import baseIsNaN from "baseIsNaN" /* 17901 */;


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
