// Module ID: 7150
// Function ID: 7151
// Name: toPropertyKey
// Dependencies: [7151, 7152]

// Module 7150 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7151 */;
import _typeof from "_typeof" /* 7152 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
