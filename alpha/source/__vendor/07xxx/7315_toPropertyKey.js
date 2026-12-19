// Module ID: 7315
// Function ID: 7316
// Name: toPropertyKey
// Dependencies: [7316, 7317]

// Module 7315 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7316 */;
import _typeof from "_typeof" /* 7317 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
