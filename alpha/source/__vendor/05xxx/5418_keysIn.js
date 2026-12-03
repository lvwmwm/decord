// Module ID: 5418
// Function ID: 5419
// Name: keysIn
// Dependencies: [518, 532, 5419]

// Module 5418 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5419)(arg0);
  }
  return tmp3;
};
