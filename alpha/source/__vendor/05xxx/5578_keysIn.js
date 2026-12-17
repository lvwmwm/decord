// Module ID: 5578
// Function ID: 5579
// Name: keysIn
// Dependencies: [518, 532, 5579]

// Module 5578 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5579)(arg0);
  }
  return tmp3;
};
