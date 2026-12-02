// Module ID: 12216
// Function ID: 12217
// Name: MarkupReactLinkUtils
// Dependencies: [7870, 7237, 2]
// Exports: isLinkTrusted

// Module 12216 (MarkupReactLinkUtils)
import MaskedLinkUtils from "MaskedLinkUtils" /* 7870 */;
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
    const tmp2Result = tmp2(7237);
    title = tmp2Result.astToString(target.content);
  }
  return tmp;
}
