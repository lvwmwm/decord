// Module ID: 19624
// Function ID: 19625
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10966, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19624 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10966 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
