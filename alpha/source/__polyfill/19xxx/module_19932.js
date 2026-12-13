// Module ID: 19932
// Function ID: 19933
// Dependencies: [7995, 19933, 19934, 5528]

// Module 19932
import baseFlatten from "baseFlatten" /* 5528 */;
import baseRest from "baseRest" /* 7995 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19933 */;
import baseDifference from "baseDifference" /* 19934 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19933), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
