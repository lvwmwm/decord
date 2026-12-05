// Module ID: 20126
// Function ID: 20127
// Name: uniqWith
// Dependencies: [17897]

// Module 20126 (uniqWith)
import baseUniq from "baseUniq" /* 17897 */;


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
