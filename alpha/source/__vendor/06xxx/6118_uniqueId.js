// Module ID: 6118
// Function ID: 6119
// Name: uniqueId
// Dependencies: [625]

// Module 6118 (uniqueId)
import toString from "toString" /* 625 */;

let c2 = 0;

export default function uniqueId(arg0) {
  c2 = c2 + 1;
  return toString(arg0) + c2;
};
