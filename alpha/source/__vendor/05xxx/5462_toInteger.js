// Module ID: 5462
// Function ID: 5463
// Name: toInteger
// Dependencies: [5463]

// Module 5462 (toInteger)
import toFinite from "toFinite" /* 5463 */;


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
