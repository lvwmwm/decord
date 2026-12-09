// Module ID: 5452
// Function ID: 5453
// Name: keysIn
// Dependencies: [518, 532, 5453]

// Module 5452 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5453)(arg0);
  }
  return tmp3;
};
