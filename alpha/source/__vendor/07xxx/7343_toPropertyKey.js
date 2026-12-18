// Module ID: 7343
// Function ID: 7344
// Name: toPropertyKey
// Dependencies: [7344, 7345]

// Module 7343 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7344 */;
import _typeof from "_typeof" /* 7345 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
