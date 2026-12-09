// Module ID: 7193
// Function ID: 7194
// Name: toPropertyKey
// Dependencies: [7194, 7195]

// Module 7193 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7194 */;
import _typeof from "_typeof" /* 7195 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
