// Module ID: 19998
// Function ID: 19999
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11414, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19998 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11414 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
