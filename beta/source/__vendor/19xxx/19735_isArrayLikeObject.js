// Module ID: 19735
// Function ID: 19736
// Name: isArrayLikeObject
// Dependencies: [535, 518]

// Module 19735 (isArrayLikeObject)
import isArrayLike from "isArrayLike" /* 518 */;
import isObjectLike from "isObjectLike" /* 535 */;


export default function isArrayLikeObject(arg0) {
  const tmp3 = isObjectLike(arg0) && isArrayLike(arg0);
  return tmp3;
};
