// Module ID: 7194
// Function ID: 7195
// Name: toPropertyKey
// Dependencies: [7195, 7196]

// Module 7194 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7195 */;
import _typeof from "_typeof" /* 7196 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
