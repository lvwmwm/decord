// Module ID: 19735
// Function ID: 19736
// Name: uniqWith
// Dependencies: [17525]

// Module 19735 (uniqWith)
import baseUniq from "baseUniq" /* 17525 */;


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
