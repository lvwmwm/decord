// Module ID: 20156
// Function ID: 20157
// Dependencies: [8069, 20157, 20158, 5580]

// Module 20156
import baseFlatten from "baseFlatten" /* 5580 */;
import baseRest from "baseRest" /* 8069 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20157 */;
import baseDifference from "baseDifference" /* 20158 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20157), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
