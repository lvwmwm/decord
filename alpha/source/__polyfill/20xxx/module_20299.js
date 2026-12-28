// Module ID: 20299
// Function ID: 20300
// Dependencies: [8172, 20300, 20301, 5679]

// Module 20299
import baseFlatten from "baseFlatten" /* 5679 */;
import baseRest from "baseRest" /* 8172 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20300 */;
import baseDifference from "baseDifference" /* 20301 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20300), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
