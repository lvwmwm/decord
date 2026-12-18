// Module ID: 5540
// Function ID: 5541
// Name: toInteger
// Dependencies: [5541]

// Module 5540 (toInteger)
import toFinite from "toFinite" /* 5541 */;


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
