// Module ID: 7217
// Function ID: 7218
// Name: toPropertyKey
// Dependencies: [7218, 7219]

// Module 7217 (toPropertyKey)
import toPrimitive from "toPrimitive" /* 7218 */;
import _typeof from "_typeof" /* 7219 */;


export default function toPropertyKey(arg0) {
  const tmp = toPrimitive(arg0, "string");
  let text = tmp;
  const obj = _typeof;
  if ("symbol" != obj.default(tmp)) {
    text = `${tmp}`;
  }
  return text;
};
