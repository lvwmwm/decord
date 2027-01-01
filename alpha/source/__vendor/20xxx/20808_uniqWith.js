// Module ID: 20808
// Function ID: 20809
// Name: uniqWith
// Dependencies: [16300]

// Module 20808 (uniqWith)
import baseUniq from "baseUniq" /* 16300 */;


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
