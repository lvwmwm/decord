// Module ID: 5409
// Function ID: 5410
// Name: toInteger
// Dependencies: [5410]

// Module 5409 (toInteger)
import toFinite from "toFinite" /* 5410 */;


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
