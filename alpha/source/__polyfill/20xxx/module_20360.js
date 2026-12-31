// Module ID: 20360
// Function ID: 20361
// Dependencies: [8169, 20361, 20362, 5680]

// Module 20360
import baseFlatten from "baseFlatten" /* 5680 */;
import baseRest from "baseRest" /* 8169 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20361 */;
import baseDifference from "baseDifference" /* 20362 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20361), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
