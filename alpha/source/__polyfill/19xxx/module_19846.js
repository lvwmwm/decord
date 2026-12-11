// Module ID: 19846
// Function ID: 19847
// Dependencies: [7985, 19847, 19848, 5526]

// Module 19846
import baseFlatten from "baseFlatten" /* 5526 */;
import baseRest from "baseRest" /* 7985 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19847 */;
import baseDifference from "baseDifference" /* 19848 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19847), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
