// Module ID: 19444
// Function ID: 19445
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10879, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19444 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10879 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
