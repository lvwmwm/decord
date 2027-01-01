// Module ID: 20066
// Function ID: 20067
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11636, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 20066 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11636 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
