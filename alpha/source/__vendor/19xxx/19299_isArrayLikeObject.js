// Module ID: 19299
// Function ID: 19300
// Name: isArrayLikeObject
// Dependencies: [535, 518]

// Module 19299 (isArrayLikeObject)
import isArrayLike from "isArrayLike" /* 518 */;
import isObjectLike from "isObjectLike" /* 535 */;


export default function isArrayLikeObject(arg0) {
  const tmp3 = isObjectLike(arg0) && isArrayLike(arg0);
  return tmp3;
};
