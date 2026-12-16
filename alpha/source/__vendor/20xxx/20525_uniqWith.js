// Module ID: 20525
// Function ID: 20526
// Name: uniqWith
// Dependencies: [15780]

// Module 20525 (uniqWith)
import baseUniq from "baseUniq" /* 15780 */;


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
