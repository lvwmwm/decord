// Module ID: 20278
// Function ID: 20279
// Dependencies: [8169, 20279, 20280, 5679]

// Module 20278
import baseFlatten from "baseFlatten" /* 5679 */;
import baseRest from "baseRest" /* 8169 */;
import isArrayLikeObject from "isArrayLikeObject" /* 20279 */;
import baseDifference from "baseDifference" /* 20280 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(20279), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
