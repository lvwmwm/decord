// Module ID: 20190
// Function ID: 20191
// Name: uniqWith
// Dependencies: [15574]

// Module 20190 (uniqWith)
import baseUniq from "baseUniq" /* 15574 */;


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
