// Module ID: 19945
// Function ID: 19946
// Dependencies: [7995, 19946, 19947, 5528]

// Module 19945
import baseFlatten from "baseFlatten" /* 5528 */;
import baseRest from "baseRest" /* 7995 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19946 */;
import baseDifference from "baseDifference" /* 19947 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19946), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
