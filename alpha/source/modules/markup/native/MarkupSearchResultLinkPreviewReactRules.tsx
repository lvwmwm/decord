// Module ID: 19991
// Function ID: 19992
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11413, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19991 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11413 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
