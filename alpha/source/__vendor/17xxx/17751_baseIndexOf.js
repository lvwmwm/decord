// Module ID: 17751
// Function ID: 17752
// Name: baseIndexOf
// Dependencies: [17752, 5377, 17753]

// Module 17751 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5377 */;
import strictIndexOf from "strictIndexOf" /* 17752 */;
import baseIsNaN from "baseIsNaN" /* 17753 */;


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
