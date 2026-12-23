// Module ID: 19977
// Function ID: 19978
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11410, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19977 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11410 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
