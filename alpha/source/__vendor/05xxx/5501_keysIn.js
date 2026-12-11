// Module ID: 5501
// Function ID: 5502
// Name: keysIn
// Dependencies: [518, 532, 5502]

// Module 5501 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5502)(arg0);
  }
  return tmp3;
};
