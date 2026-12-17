// Module ID: 5535
// Function ID: 5536
// Name: toInteger
// Dependencies: [5536]

// Module 5535 (toInteger)
import toFinite from "toFinite" /* 5536 */;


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
