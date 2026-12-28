// Module ID: 20746
// Function ID: 20747
// Name: uniqWith
// Dependencies: [16146]

// Module 20746 (uniqWith)
import baseUniq from "baseUniq" /* 16146 */;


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
