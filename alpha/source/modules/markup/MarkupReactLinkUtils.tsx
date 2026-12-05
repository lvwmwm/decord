// Module ID: 11810
// Function ID: 11811
// Name: MarkupReactLinkUtils
// Dependencies: [7946, 6820, 2]
// Exports: isLinkTrusted

// Module 11810 (MarkupReactLinkUtils)
import MaskedLinkUtils from "MaskedLinkUtils" /* 7946 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/MarkupReactLinkUtils.tsx");

export function isLinkTrusted(target) {
  let tmp = null != target.target;
  if (tmp) {
    MaskedLinkUtils;
    const tmp2 = require;
    if (null != target.title) {
      let title;
      if ("" !== target.title) {
        title = target.title;
      }
      tmp = tmp5(tmp6, title);
    }
    const tmp2Result = tmp2(6820);
    title = tmp2Result.astToString(target.content);
  }
  return tmp;
}
