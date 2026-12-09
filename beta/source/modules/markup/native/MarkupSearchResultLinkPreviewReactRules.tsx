// Module ID: 19435
// Function ID: 19436
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10877, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19435 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10877 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
