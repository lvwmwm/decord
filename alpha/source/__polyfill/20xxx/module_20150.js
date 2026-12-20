// Module ID: 20150
// Function ID: 20151
// Dependencies: [8069, 20151, 20152, 5580]

// Module 20150
import baseFlatten from "baseFlatten" /* 5580 */;
import baseRest from "baseRest" /* 8069 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20151 */;
import baseDifference from "baseDifference" /* 20152 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20151), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
