// Module ID: 5439
// Function ID: 5440
// Name: toInteger
// Dependencies: [5440]

// Module 5439 (toInteger)
import toFinite from "toFinite" /* 5440 */;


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
