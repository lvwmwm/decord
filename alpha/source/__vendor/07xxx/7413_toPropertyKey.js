// Module ID: 7413
// Function ID: 7414
// Name: toPropertyKey
// Dependencies: [7414, 7415]

// Module 7413 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7414 */;
import _typeof from "_typeof" /* 7415 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
