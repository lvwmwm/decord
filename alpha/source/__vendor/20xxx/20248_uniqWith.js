// Module ID: 20248
// Function ID: 20249
// Name: uniqWith
// Dependencies: [15602]

// Module 20248 (uniqWith)
import baseUniq from "baseUniq" /* 15602 */;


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
