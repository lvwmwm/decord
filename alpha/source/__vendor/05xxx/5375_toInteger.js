// Module ID: 5375
// Function ID: 5376
// Name: toInteger
// Dependencies: [5376]

// Module 5375 (toInteger)
import toFinite from "toFinite" /* 5376 */;


export default function toInteger(arg0) {
  const tmp = toFinite(arg0);
  const result = tmp % 1;
  let num = 0;
  if (tmp == tmp) {
    let diff = tmp;
    if (result) {
      diff = tmp - result;
    }
    num = diff;
  }
  return num;
};
