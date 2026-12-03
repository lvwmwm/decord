// Module ID: 19557
// Function ID: 19558
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10723, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19557 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10723 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
