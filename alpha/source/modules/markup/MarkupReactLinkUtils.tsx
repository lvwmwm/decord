// Module ID: 12504
// Function ID: 12505
// Name: MarkupReactLinkUtils
// Dependencies: [8154, 7016, 2]
// Exports: isLinkTrusted

// Module 12504 (MarkupReactLinkUtils)
import MaskedLinkUtils from "MaskedLinkUtils" /* 8154 */;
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
    const tmp2Result = tmp2(7016);
    title = tmp2Result.astToString(target.content);
  }
  return tmp;
}
