// Module ID: 20725
// Function ID: 20726
// Name: uniqWith
// Dependencies: [16128]

// Module 20725 (uniqWith)
import baseUniq from "baseUniq" /* 16128 */;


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
