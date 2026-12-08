// Module ID: 5453
// Function ID: 5454
// Name: keysIn
// Dependencies: [518, 532, 5454]

// Module 5453 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5454)(arg0);
  }
  return tmp3;
};
