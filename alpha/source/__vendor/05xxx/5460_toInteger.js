// Module ID: 5460
// Function ID: 5461
// Name: toInteger
// Dependencies: [5461]

// Module 5460 (toInteger)
import toFinite from "toFinite" /* 5461 */;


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
