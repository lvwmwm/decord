// Module ID: 20554
// Function ID: 20555
// Name: uniqWith
// Dependencies: [15818]

// Module 20554 (uniqWith)
import baseUniq from "baseUniq" /* 15818 */;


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
