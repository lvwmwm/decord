// Module ID: 19074
// Function ID: 19075
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10709, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19074 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10709 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
