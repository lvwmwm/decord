// Module ID: 20060
// Function ID: 20061
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11625, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 20060 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11625 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
