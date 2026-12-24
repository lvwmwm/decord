// Module ID: 20739
// Function ID: 20740
// Name: uniqWith
// Dependencies: [16138]

// Module 20739 (uniqWith)
import baseUniq from "baseUniq" /* 16138 */;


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
