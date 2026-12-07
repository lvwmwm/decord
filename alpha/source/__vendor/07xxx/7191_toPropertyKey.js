// Module ID: 7191
// Function ID: 7192
// Name: toPropertyKey
// Dependencies: [7192, 7193]

// Module 7191 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7192 */;
import _typeof from "_typeof" /* 7193 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
