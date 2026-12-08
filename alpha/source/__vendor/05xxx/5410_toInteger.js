// Module ID: 5410
// Function ID: 5411
// Name: toInteger
// Dependencies: [5411]

// Module 5410 (toInteger)
import toFinite from "toFinite" /* 5411 */;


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
