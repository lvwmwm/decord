// Module ID: 20382
// Function ID: 20383
// Name: uniqWith
// Dependencies: [15686]

// Module 20382 (uniqWith)
import baseUniq from "baseUniq" /* 15686 */;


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
