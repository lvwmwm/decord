// Module ID: 19847
// Function ID: 19848
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11251, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19847 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11251 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
