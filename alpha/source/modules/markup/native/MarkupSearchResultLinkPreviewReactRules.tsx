// Module ID: 20023
// Function ID: 20024
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11413, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 20023 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
