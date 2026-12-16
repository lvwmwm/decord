// Module ID: 20070
// Function ID: 20071
// Dependencies: [8067, 20071, 20072, 5597]

// Module 20070
import baseFlatten from "baseFlatten" /* 5597 */;
import baseRest from "baseRest" /* 8067 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20071 */;
import baseDifference from "baseDifference" /* 20072 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20071), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
