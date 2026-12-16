// Module ID: 20177
// Function ID: 20178
// Name: uniqWith
// Dependencies: [15562]

// Module 20177 (uniqWith)
import baseUniq from "baseUniq" /* 15562 */;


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
