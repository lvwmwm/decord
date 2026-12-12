// Module ID: 19924
// Function ID: 19925
// Dependencies: [7995, 19925, 19926, 5528]

// Module 19924
import baseFlatten from "baseFlatten" /* 5528 */;
import baseRest from "baseRest" /* 7995 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19925 */;
import baseDifference from "baseDifference" /* 19926 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19925), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
