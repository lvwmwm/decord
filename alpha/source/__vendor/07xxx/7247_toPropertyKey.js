// Module ID: 7247
// Function ID: 7248
// Name: toPropertyKey
// Dependencies: [7248, 7249]

// Module 7247 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7248 */;
import _typeof from "_typeof" /* 7249 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
