// Module ID: 19772
// Function ID: 19773
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11052, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19772 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11052 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
