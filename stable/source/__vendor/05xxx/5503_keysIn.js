// Module ID: 5503
// Function ID: 5504
// Name: keysIn
// Dependencies: [518, 532, 5504]

// Module 5503 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5504)(arg0);
  }
  return tmp3;
};
