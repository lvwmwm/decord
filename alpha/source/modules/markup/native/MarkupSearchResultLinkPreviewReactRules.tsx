// Module ID: 19396
// Function ID: 19397
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10841, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19396 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10841 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
