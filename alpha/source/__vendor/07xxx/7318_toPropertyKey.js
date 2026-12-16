// Module ID: 7318
// Function ID: 7319
// Name: toPropertyKey
// Dependencies: [7319, 7320]

// Module 7318 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7319 */;
import _typeof from "_typeof" /* 7320 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
