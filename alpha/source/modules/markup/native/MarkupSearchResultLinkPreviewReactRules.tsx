// Module ID: 19506
// Function ID: 19507
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10905, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19506 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10905 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
