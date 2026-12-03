// Module ID: 19847
// Function ID: 19848
// Dependencies: [7895, 19848, 19849, 5443]

// Module 19847
import baseFlatten from "baseFlatten" /* 5443 */;
import baseRest from "baseRest" /* 7895 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19848 */;
import baseDifference from "baseDifference" /* 19849 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19848), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
