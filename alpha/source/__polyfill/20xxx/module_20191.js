// Module ID: 20191
// Function ID: 20192
// Dependencies: [8097, 20192, 20193, 5608]

// Module 20191
import baseFlatten from "baseFlatten" /* 5608 */;
import baseRest from "baseRest" /* 8097 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20192 */;
import baseDifference from "baseDifference" /* 20193 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20192), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
