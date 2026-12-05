// Module ID: 19685
// Function ID: 19686
// Dependencies: [7930, 19686, 19687, 5475]

// Module 19685
import baseFlatten from "baseFlatten" /* 5475 */;
import baseRest from "baseRest" /* 7930 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19686 */;
import baseDifference from "baseDifference" /* 19687 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19686), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
