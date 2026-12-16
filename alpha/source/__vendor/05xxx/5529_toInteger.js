// Module ID: 5529
// Function ID: 5530
// Name: toInteger
// Dependencies: [5530]

// Module 5529 (toInteger)
import toFinite from "toFinite" /* 5530 */;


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
