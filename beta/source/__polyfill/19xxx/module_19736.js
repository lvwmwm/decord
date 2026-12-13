// Module ID: 19736
// Function ID: 19737
// Dependencies: [7933, 19737, 19738, 5477]

// Module 19736
import baseFlatten from "baseFlatten" /* 5477 */;
import baseRest from "baseRest" /* 7933 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19737 */;
import baseDifference from "baseDifference" /* 19738 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19737), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
