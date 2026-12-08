// Module ID: 19744
// Function ID: 19745
// Dependencies: [7935, 19745, 19746, 5478]

// Module 19744
import baseFlatten from "baseFlatten" /* 5478 */;
import baseRest from "baseRest" /* 7935 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19745 */;
import baseDifference from "baseDifference" /* 19746 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19745), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
