// Module ID: 19767
// Function ID: 19768
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11050, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19767 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11050 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
