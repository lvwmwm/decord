// Module ID: 20275
// Function ID: 20276
// Dependencies: [8167, 20276, 20277, 5677]

// Module 20275
import baseFlatten from "baseFlatten" /* 5677 */;
import baseRest from "baseRest" /* 8167 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20276 */;
import baseDifference from "baseDifference" /* 20277 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20276), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
