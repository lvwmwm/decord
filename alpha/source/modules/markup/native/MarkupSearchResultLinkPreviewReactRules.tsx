// Module ID: 19645
// Function ID: 19646
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10973, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19645 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
