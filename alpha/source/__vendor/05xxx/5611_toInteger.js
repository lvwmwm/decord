// Module ID: 5611
// Function ID: 5612
// Name: toInteger
// Dependencies: [5612]

// Module 5611 (toInteger)
import toFinite from "toFinite" /* 5612 */;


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
