// Module ID: 5424
// Function ID: 5425
// Name: toInteger
// Dependencies: [5425]

// Module 5424 (toInteger)
import toFinite from "toFinite" /* 5425 */;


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
