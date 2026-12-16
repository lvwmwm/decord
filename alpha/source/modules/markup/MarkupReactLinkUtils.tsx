// Module ID: 12147
// Function ID: 12148
// Name: MarkupReactLinkUtils
// Dependencies: [8052, 6921, 2]
// Exports: isLinkTrusted

// Module 12147 (MarkupReactLinkUtils)
import MaskedLinkUtils from "MaskedLinkUtils" /* 8052 */;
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
    const tmp2Result = tmp2(6921);
    title = tmp2Result.astToString(target.content);
  }
  return tmp;
}
