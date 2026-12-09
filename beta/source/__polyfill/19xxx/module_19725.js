// Module ID: 19725
// Function ID: 19726
// Dependencies: [7931, 19726, 19727, 5475]

// Module 19725
import baseFlatten from "baseFlatten" /* 5475 */;
import baseRest from "baseRest" /* 7931 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19726 */;
import baseDifference from "baseDifference" /* 19727 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19726), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
