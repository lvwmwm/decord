// Module ID: 19355
// Function ID: 19356
// Dependencies: [7884, 19356, 19357, 5982]

// Module 19355
import baseFlatten from "baseFlatten" /* 5982 */;
import baseRest from "baseRest" /* 7884 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19356 */;
import baseDifference from "baseDifference" /* 19357 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19356), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
