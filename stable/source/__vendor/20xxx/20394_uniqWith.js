// Module ID: 20394
// Function ID: 20395
// Name: uniqWith
// Dependencies: [15690]

// Module 20394 (uniqWith)
import baseUniq from "baseUniq" /* 15690 */;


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
