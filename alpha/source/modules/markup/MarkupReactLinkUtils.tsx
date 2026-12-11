// Module ID: 11987
// Function ID: 11988
// Name: MarkupReactLinkUtils
// Dependencies: [7970, 6845, 2]
// Exports: isLinkTrusted

// Module 11987 (MarkupReactLinkUtils)
import MaskedLinkUtils from "MaskedLinkUtils" /* 7970 */;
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
    const tmp2Result = tmp2(6845);
    title = tmp2Result.astToString(target.content);
  }
  return tmp;
}
