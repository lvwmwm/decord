// Module ID: 7190
// Function ID: 7191
// Name: toPropertyKey
// Dependencies: [7191, 7192]

// Module 7190 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7191 */;
import _typeof from "_typeof" /* 7192 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
