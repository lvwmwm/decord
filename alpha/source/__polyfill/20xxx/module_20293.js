// Module ID: 20293
// Function ID: 20294
// Dependencies: [8171, 20294, 20295, 5679]

// Module 20293
import baseFlatten from "baseFlatten" /* 5679 */;
import baseRest from "baseRest" /* 8171 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20294 */;
import baseDifference from "baseDifference" /* 20295 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20294), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
