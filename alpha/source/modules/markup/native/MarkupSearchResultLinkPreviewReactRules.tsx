// Module ID: 19017
// Function ID: 19018
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10651, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19017 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10651 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
