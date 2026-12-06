// Module ID: 19686
// Function ID: 19687
// Dependencies: [7930, 19687, 19688, 5475]

// Module 19686
import baseFlatten from "baseFlatten" /* 5475 */;
import baseRest from "baseRest" /* 7930 */;
import isArrayLikeObject from "isArrayLikeObject" /* 19687 */;
import baseDifference from "baseDifference" /* 19688 */;


export default baseRest((arg0, arg1) => {
  let tmpResultResult;
  if (isArrayLikeObject(arg0)) {
    const tmpResult = baseDifference;
    const tmpResult2 = baseFlatten;
    tmpResultResult = tmpResult(arg0, tmpResult2(arg1, 1, tmp(19687), true));
  } else {
    tmpResultResult = [];
  }
  return tmpResultResult;
});
