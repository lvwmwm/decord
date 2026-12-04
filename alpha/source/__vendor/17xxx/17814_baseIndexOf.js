// Module ID: 17814
// Function ID: 17815
// Name: baseIndexOf
// Dependencies: [17815, 5441, 17816]

// Module 17814 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5441 */;
import strictIndexOf from "strictIndexOf" /* 17815 */;
import baseIsNaN from "baseIsNaN" /* 17816 */;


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
