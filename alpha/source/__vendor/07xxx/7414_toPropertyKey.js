// Module ID: 7414
// Function ID: 7415
// Name: toPropertyKey
// Dependencies: [7415, 7416]

// Module 7414 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7415 */;
import _typeof from "_typeof" /* 7416 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
