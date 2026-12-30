// Module ID: 20349
// Function ID: 20350
// Dependencies: [8169, 20350, 20351, 5680]

// Module 20349
import baseFlatten from "baseFlatten" /* 5680 */;
import baseRest from "baseRest" /* 8169 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20350 */;
import baseDifference from "baseDifference" /* 20351 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20350), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
