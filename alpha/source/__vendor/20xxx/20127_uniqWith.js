// Module ID: 20127
// Function ID: 20128
// Name: uniqWith
// Dependencies: [17898]

// Module 20127 (uniqWith)
import baseUniq from "baseUniq" /* 17898 */;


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
