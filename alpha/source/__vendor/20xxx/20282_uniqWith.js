// Module ID: 20282
// Function ID: 20283
// Name: uniqWith
// Dependencies: [17749]

// Module 20282 (uniqWith)
import baseUniq from "baseUniq" /* 17749 */;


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
