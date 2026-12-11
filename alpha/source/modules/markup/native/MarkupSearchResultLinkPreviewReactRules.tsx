// Module ID: 19584
// Function ID: 19585
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10953, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19584 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10953 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
