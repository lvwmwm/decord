// Module ID: 5655
// Function ID: 5656
// Name: keysIn
// Dependencies: [518, 532, 5656]

// Module 5655 (keysIn)
import isArrayLike from "isArrayLike" /* 518 */;


export default function keysIn(arg0) {
  let tmp3;
  if (isArrayLike(arg0)) {
    tmp3 = tmp(532)(arg0, true);
  } else {
    tmp3 = tmp(5656)(arg0);
  }
  return tmp3;
};
