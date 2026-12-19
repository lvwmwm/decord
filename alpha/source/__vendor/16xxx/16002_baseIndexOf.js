// Module ID: 16002
// Function ID: 16003
// Name: baseIndexOf
// Dependencies: [16003, 5514, 16004]

// Module 16002 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5514 */;
import strictIndexOf from "strictIndexOf" /* 16003 */;
import baseIsNaN from "baseIsNaN" /* 16004 */;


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
