// Module ID: 5528
// Function ID: 5529
// Name: toPropertyKey
// Dependencies: [5529, 5530]

// Module 5528 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 5529 */;
import _typeof from "_typeof" /* 5530 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
