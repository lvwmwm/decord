// Module ID: 12744
// Function ID: 12745
// Name: conjureShareLinkMaxAges
// Dependencies: [1114, 2]
// Exports: conjureShareLinkMaxAgeLabel

// Module 12744 (conjureShareLinkMaxAges)
import intl4 from "intl" /* 1114 */;
import size from "module_2" /* 2 */;

let c2 = 3600;
let c3 = 86400;
const items = [1800, 3600, 21600, 43200, 86400, 604800];
const result = size.fileFinishedImporting("modules/conjure/share/conjureShareLinkMaxAges.tsx");

export const CONJURE_SHARE_LINK_MAX_AGES = items;
export const CONJURE_SHARE_LINK_DEFAULT_MAX_AGE = 604800;
export function conjureShareLinkMaxAgeLabel(maxAge) {
  let formatToPlainStringResult;
  if (maxAge < c2) {
    const intl3 = intl4.intl;
    const obj2 = { minutes: maxAge / 60 };
    formatToPlainStringResult = intl3.formatToPlainString(intl4.t.iXLF9W, obj2);
  } else if (maxAge < c3) {
    const intl2 = intl4.intl;
    const obj3 = { hours: maxAge / tmp };
    formatToPlainStringResult = intl2.formatToPlainString(intl4.t.xCjYxK, obj3);
  } else {
    const intl = intl4.intl;
    const obj = { days: maxAge / tmp9 };
    formatToPlainStringResult = intl.formatToPlainString(intl4.t["k2UNz+"], obj);
  }
  return formatToPlainStringResult;
}
