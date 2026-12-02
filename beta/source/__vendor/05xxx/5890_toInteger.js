// Module ID: 5890
// Function ID: 5891
// Name: toInteger
// Dependencies: [5891]

// Module 5890 (toInteger)
import toFinite from "toFinite" /* 5891 */;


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
