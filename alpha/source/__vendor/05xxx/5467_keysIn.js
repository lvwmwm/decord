// Module ID: 5467
// Function ID: 5468
// Name: keysIn
// Dependencies: [518, 532, 5468]

// Module 5467 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5468)(arg0);
  }
  return tmp3;
};
