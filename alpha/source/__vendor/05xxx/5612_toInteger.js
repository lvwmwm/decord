// Module ID: 5612
// Function ID: 5613
// Name: toInteger
// Dependencies: [5613]

// Module 5612 (toInteger)
import toFinite from "toFinite" /* 5613 */;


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
