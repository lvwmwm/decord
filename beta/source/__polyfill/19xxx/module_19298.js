// Module ID: 19298
// Function ID: 19299
// Dependencies: [7827, 19299, 19300, 5925]

// Module 19298
import baseFlatten from "baseFlatten" /* 5925 */;
import baseRest from "baseRest" /* 7827 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19299 */;
import baseDifference from "baseDifference" /* 19300 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19299), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
