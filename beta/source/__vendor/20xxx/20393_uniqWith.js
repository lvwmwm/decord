// Module ID: 20393
// Function ID: 20394
// Name: uniqWith
// Dependencies: [15689]

// Module 20393 (uniqWith)
import baseUniq from "baseUniq" /* 15689 */;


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
