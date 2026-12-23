// Module ID: 7411
// Function ID: 7412
// Name: toPropertyKey
// Dependencies: [7412, 7413]

// Module 7411 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7412 */;
import _typeof from "_typeof" /* 7413 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
