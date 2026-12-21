// Module ID: 19853
// Function ID: 19854
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11294, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19853 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11294 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
