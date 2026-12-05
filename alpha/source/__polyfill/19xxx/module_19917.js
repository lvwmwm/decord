// Module ID: 19917
// Function ID: 19918
// Dependencies: [7961, 19918, 19919, 5507]

// Module 19917
import baseFlatten from "baseFlatten" /* 5507 */;
import baseRest from "baseRest" /* 7961 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19918 */;
import baseDifference from "baseDifference" /* 19919 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19918), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
