// Module ID: 7333
// Function ID: 7334
// Name: toPropertyKey
// Dependencies: [7334, 7335]

// Module 7333 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7334 */;
import _typeof from "_typeof" /* 7335 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
