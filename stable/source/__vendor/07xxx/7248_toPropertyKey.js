// Module ID: 7248
// Function ID: 7249
// Name: toPropertyKey
// Dependencies: [7249, 7250]

// Module 7248 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7249 */;
import _typeof from "_typeof" /* 7250 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
