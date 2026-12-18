// Module ID: 20638
// Function ID: 20639
// Name: uniqWith
// Dependencies: [15942]

// Module 20638 (uniqWith)
import baseUniq from "baseUniq" /* 15942 */;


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
