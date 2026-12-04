// Module ID: 7215
// Function ID: 7216
// Name: toPropertyKey
// Dependencies: [7216, 7217]

// Module 7215 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7216 */;
import _typeof from "_typeof" /* 7217 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
