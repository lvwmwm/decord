// Module ID: 19731
// Function ID: 19732
// Dependencies: [7931, 19732, 19733, 5475]

// Module 19731
import baseFlatten from "baseFlatten" /* 5475 */;
import baseRest from "baseRest" /* 7931 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19732 */;
import baseDifference from "baseDifference" /* 19733 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19732), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
