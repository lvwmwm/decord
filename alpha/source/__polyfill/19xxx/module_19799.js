// Module ID: 19799
// Function ID: 19800
// Dependencies: [7949, 19800, 19801, 5492]

// Module 19799
import baseFlatten from "baseFlatten" /* 5492 */;
import baseRest from "baseRest" /* 7949 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19800 */;
import baseDifference from "baseDifference" /* 19801 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19800), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
