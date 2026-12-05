// Module ID: 20358
// Function ID: 20359
// Name: uniqWith
// Dependencies: [17814]

// Module 20358 (uniqWith)
import baseUniq from "baseUniq" /* 17814 */;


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
