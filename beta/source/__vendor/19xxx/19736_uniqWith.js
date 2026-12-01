// Module ID: 19736
// Function ID: 19737
// Name: uniqWith
// Dependencies: [17526]

// Module 19736 (uniqWith)
import baseUniq from "baseUniq" /* 17526 */;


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
