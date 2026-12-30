// Module ID: 20795
// Function ID: 20796
// Name: uniqWith
// Dependencies: [16259]

// Module 20795 (uniqWith)
import baseUniq from "baseUniq" /* 16259 */;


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
