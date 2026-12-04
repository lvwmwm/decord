// Module ID: 5482
// Function ID: 5483
// Name: keysIn
// Dependencies: [518, 532, 5483]

// Module 5482 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5483)(arg0);
  }
  return tmp3;
};
