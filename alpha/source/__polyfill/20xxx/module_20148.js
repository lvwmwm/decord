// Module ID: 20148
// Function ID: 20149
// Dependencies: [8069, 20149, 20150, 5580]

// Module 20148
import baseFlatten from "baseFlatten" /* 5580 */;
import baseRest from "baseRest" /* 8069 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20149 */;
import baseDifference from "baseDifference" /* 20150 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20149), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
