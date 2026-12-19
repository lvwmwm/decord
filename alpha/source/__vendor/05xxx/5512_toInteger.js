// Module ID: 5512
// Function ID: 5513
// Name: toInteger
// Dependencies: [5513]

// Module 5512 (toInteger)
import toFinite from "toFinite" /* 5513 */;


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
