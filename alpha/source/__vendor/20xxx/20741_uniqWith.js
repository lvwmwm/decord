// Module ID: 20741
// Function ID: 20742
// Name: uniqWith
// Dependencies: [16139]

// Module 20741 (uniqWith)
import baseUniq from "baseUniq" /* 16139 */;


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
