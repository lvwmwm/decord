// Module ID: 20292
// Function ID: 20293
// Dependencies: [8171, 20293, 20294, 5679]

// Module 20292
import baseFlatten from "baseFlatten" /* 5679 */;
import baseRest from "baseRest" /* 8171 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20293 */;
import baseDifference from "baseDifference" /* 20294 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20293), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
