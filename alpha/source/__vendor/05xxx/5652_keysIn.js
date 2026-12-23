// Module ID: 5652
// Function ID: 5653
// Name: keysIn
// Dependencies: [518, 532, 5653]

// Module 5652 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5653)(arg0);
  }
  return tmp3;
};
