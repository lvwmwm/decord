// Module ID: 7242
// Function ID: 7243
// Name: toPropertyKey
// Dependencies: [7243, 7244]

// Module 7242 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7243 */;
import _typeof from "_typeof" /* 7244 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
