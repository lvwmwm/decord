// Module ID: 12733
// Function ID: 12734
// Name: MarkupReactLinkUtils
// Dependencies: [8155, 7017, 2]
// Exports: isLinkTrusted

// Module 12733 (MarkupReactLinkUtils)
import MaskedLinkUtils from "MaskedLinkUtils" /* 8155 */;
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
    const tmp2Result = tmp2(7017);
    title = tmp2Result.astToString(target.content);
  }
  return tmp;
}
