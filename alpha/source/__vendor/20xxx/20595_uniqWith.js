// Module ID: 20595
// Function ID: 20596
// Name: uniqWith
// Dependencies: [16000]

// Module 20595 (uniqWith)
import baseUniq from "baseUniq" /* 16000 */;


export default function uniqWith(arg0, fn) {
  let tmp;
  if (typeof fn === "function") {
    tmp = fn;
  }
  const tmp2 = arg0;
  if (tmp2) {
    if (arg0.length) {
      baseUniq(arg0, undefined, tmp);
    }
    return [];
  }
};
