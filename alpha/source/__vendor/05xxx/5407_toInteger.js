// Module ID: 5407
// Function ID: 5408
// Name: toInteger
// Dependencies: [5408]

// Module 5407 (toInteger)
import toFinite from "toFinite" /* 5408 */;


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
