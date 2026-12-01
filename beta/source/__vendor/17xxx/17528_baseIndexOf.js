// Module ID: 17528
// Function ID: 17529
// Name: baseIndexOf
// Dependencies: [17529, 5835, 17530]

// Module 17528 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5835 */;
import strictIndexOf from "strictIndexOf" /* 17529 */;
import baseIsNaN from "baseIsNaN" /* 17530 */;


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
