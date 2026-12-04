// Module ID: 19626
// Function ID: 19627
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10790, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19626 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10790 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
