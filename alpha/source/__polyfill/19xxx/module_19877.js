// Module ID: 19877
// Function ID: 19878
// Dependencies: [7990, 19878, 19879, 5530]

// Module 19877
import baseFlatten from "baseFlatten" /* 5530 */;
import baseRest from "baseRest" /* 7990 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19878 */;
import baseDifference from "baseDifference" /* 19879 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19878), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
