// Module ID: 19975
// Function ID: 19976
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11408, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19975 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11408 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
