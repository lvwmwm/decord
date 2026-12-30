// Module ID: 20048
// Function ID: 20049
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11431, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 20048 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11431 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
