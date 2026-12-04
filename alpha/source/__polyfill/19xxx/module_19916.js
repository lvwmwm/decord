// Module ID: 19916
// Function ID: 19917
// Dependencies: [7960, 19917, 19918, 5507]

// Module 19916
import baseFlatten from "baseFlatten" /* 5507 */;
import baseRest from "baseRest" /* 7960 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19917 */;
import baseDifference from "baseDifference" /* 19918 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19917), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
