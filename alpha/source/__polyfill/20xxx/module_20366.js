// Module ID: 20366
// Function ID: 20367
// Dependencies: [8170, 20367, 20368, 5680]

// Module 20366
import baseFlatten from "baseFlatten" /* 5680 */;
import baseRest from "baseRest" /* 8170 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20367 */;
import baseDifference from "baseDifference" /* 20368 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20367), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
