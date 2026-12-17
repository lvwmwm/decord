// Module ID: 19803
// Function ID: 19804
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11062, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19803 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11062 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
