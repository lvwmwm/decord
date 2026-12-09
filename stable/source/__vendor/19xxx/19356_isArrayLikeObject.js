// Module ID: 19356
// Function ID: 19357
// Name: isArrayLikeObject
// Dependencies: [535, 518]

// Module 19356 (isArrayLikeObject)
import isArrayLike from "isArrayLike" /* 518 */;
import isObjectLike from "isObjectLike" /* 535 */;


export default function isArrayLikeObject(arg0) {
  const tmp3 = isObjectLike(arg0) && isArrayLike(arg0);
  return tmp3;
};
