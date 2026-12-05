// Module ID: 17816
// Function ID: 17817
// Name: baseIndexOf
// Dependencies: [17817, 5441, 17818]

// Module 17816 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5441 */;
import strictIndexOf from "strictIndexOf" /* 17817 */;
import baseIsNaN from "baseIsNaN" /* 17818 */;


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
