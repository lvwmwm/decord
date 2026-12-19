// Module ID: 19845
// Function ID: 19846
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11251, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19845 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11251 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
