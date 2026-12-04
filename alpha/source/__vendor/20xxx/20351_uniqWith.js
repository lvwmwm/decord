// Module ID: 20351
// Function ID: 20352
// Name: uniqWith
// Dependencies: [17812]

// Module 20351 (uniqWith)
import baseUniq from "baseUniq" /* 17812 */;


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
