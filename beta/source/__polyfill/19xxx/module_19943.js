// Module ID: 19943
// Function ID: 19944
// Dependencies: [7995, 19944, 19945, 5528]

// Module 19943
import baseFlatten from "baseFlatten" /* 5528 */;
import baseRest from "baseRest" /* 7995 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19944 */;
import baseDifference from "baseDifference" /* 19945 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19944), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
