// Module ID: 20597
// Function ID: 20598
// Name: uniqWith
// Dependencies: [16003]

// Module 20597 (uniqWith)
import baseUniq from "baseUniq" /* 16003 */;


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
