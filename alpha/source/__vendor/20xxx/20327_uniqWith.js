// Module ID: 20327
// Function ID: 20328
// Name: uniqWith
// Dependencies: [15663]

// Module 20327 (uniqWith)
import baseUniq from "baseUniq" /* 15663 */;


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
