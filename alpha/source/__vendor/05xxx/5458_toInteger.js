// Module ID: 5458
// Function ID: 5459
// Name: toInteger
// Dependencies: [5459]

// Module 5458 (toInteger)
import toFinite from "toFinite" /* 5459 */;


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
