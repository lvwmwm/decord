// Module ID: 20722
// Function ID: 20723
// Name: uniqWith
// Dependencies: [16126]

// Module 20722 (uniqWith)
import baseUniq from "baseUniq" /* 16126 */;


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
