// Module ID: 20769
// Function ID: 20770
// Name: uniqWith
// Dependencies: [16196]

// Module 20769 (uniqWith)
import baseUniq from "baseUniq" /* 16196 */;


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
