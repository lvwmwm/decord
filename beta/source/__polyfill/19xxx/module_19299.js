// Module ID: 19299
// Function ID: 19300
// Dependencies: [7827, 19300, 19301, 5925]

// Module 19299
import baseFlatten from "baseFlatten" /* 5925 */;
import baseRest from "baseRest" /* 7827 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19300 */;
import baseDifference from "baseDifference" /* 19301 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19300), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
