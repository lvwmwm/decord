// Module ID: 20296
// Function ID: 20297
// Name: uniqWith
// Dependencies: [15646]

// Module 20296 (uniqWith)
import baseUniq from "baseUniq" /* 15646 */;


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
