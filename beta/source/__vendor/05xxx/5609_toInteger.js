// Module ID: 5609
// Function ID: 5610
// Name: toInteger
// Dependencies: [5610]

// Module 5609 (toInteger)
import toFinite from "toFinite" /* 5610 */;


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
