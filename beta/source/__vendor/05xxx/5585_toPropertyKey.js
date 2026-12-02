// Module ID: 5585
// Function ID: 5586
// Name: toPropertyKey
// Dependencies: [5586, 5587]

// Module 5585 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 5586 */;
import _typeof from "_typeof" /* 5587 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
