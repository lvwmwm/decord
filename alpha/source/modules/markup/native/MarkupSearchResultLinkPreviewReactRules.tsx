// Module ID: 19993
// Function ID: 19994
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11413, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19993 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
