// Module ID: 20106
// Function ID: 20107
// Dependencies: [8083, 20107, 20108, 5603]

// Module 20106
import baseFlatten from "baseFlatten" /* 5603 */;
import baseRest from "baseRest" /* 8083 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20107 */;
import baseDifference from "baseDifference" /* 20108 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20107), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
