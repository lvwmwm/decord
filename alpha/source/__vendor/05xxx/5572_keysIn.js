// Module ID: 5572
// Function ID: 5573
// Name: keysIn
// Dependencies: [518, 532, 5573]

// Module 5572 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5573)(arg0);
  }
  return tmp3;
};
