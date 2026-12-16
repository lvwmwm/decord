// Module ID: 19446
// Function ID: 19447
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10879, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19446 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10879 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
