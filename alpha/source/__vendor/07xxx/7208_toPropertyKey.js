// Module ID: 7208
// Function ID: 7209
// Name: toPropertyKey
// Dependencies: [7209, 7210]

// Module 7208 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7209 */;
import _typeof from "_typeof" /* 7210 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
