// Module ID: 20075
// Function ID: 20076
// Dependencies: [8067, 20076, 20077, 5597]

// Module 20075
import baseFlatten from "baseFlatten" /* 5597 */;
import baseRest from "baseRest" /* 8067 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20076 */;
import baseDifference from "baseDifference" /* 20077 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20076), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
