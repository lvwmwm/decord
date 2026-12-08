// Module ID: 19454
// Function ID: 19455
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10887, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19454 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10887 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
