// Module ID: 20802
// Function ID: 20803
// Name: uniqWith
// Dependencies: [16286]

// Module 20802 (uniqWith)
import baseUniq from "baseUniq" /* 16286 */;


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
