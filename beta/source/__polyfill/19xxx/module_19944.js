// Module ID: 19944
// Function ID: 19945
// Dependencies: [7995, 19945, 19946, 5528]

// Module 19944
import baseFlatten from "baseFlatten" /* 5528 */;
import baseRest from "baseRest" /* 7995 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19945 */;
import baseDifference from "baseDifference" /* 19946 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19945), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
