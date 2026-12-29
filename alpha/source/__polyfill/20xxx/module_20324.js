// Module ID: 20324
// Function ID: 20325
// Dependencies: [8172, 20325, 20326, 5680]

// Module 20324
import baseFlatten from "baseFlatten" /* 5680 */;
import baseRest from "baseRest" /* 8172 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20325 */;
import baseDifference from "baseDifference" /* 20326 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20325), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
