// Module ID: 19734
// Function ID: 19735
// Dependencies: [7933, 19735, 19736, 5477]

// Module 19734
import baseFlatten from "baseFlatten" /* 5477 */;
import baseRest from "baseRest" /* 7933 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19735 */;
import baseDifference from "baseDifference" /* 19736 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19735), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
