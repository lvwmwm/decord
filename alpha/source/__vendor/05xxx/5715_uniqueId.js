// Module ID: 5715
// Function ID: 5716
// Name: uniqueId
// Dependencies: [625]

// Module 5715 (uniqueId)
import toString from "toString" /* 625 */;

let c2 = 0;

export default function uniqueId(arg0) {
  c2 = c2 + 1;
  return toString(arg0) + c2;
};
