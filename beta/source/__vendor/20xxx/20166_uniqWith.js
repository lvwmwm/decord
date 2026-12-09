// Module ID: 20166
// Function ID: 20167
// Name: uniqWith
// Dependencies: [15560]

// Module 20166 (uniqWith)
import baseUniq from "baseUniq" /* 15560 */;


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
