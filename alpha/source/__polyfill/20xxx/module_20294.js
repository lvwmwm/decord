// Module ID: 20294
// Function ID: 20295
// Dependencies: [8171, 20295, 20296, 5679]

// Module 20294
import baseFlatten from "baseFlatten" /* 5679 */;
import baseRest from "baseRest" /* 8171 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20295 */;
import baseDifference from "baseDifference" /* 20296 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20295), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
