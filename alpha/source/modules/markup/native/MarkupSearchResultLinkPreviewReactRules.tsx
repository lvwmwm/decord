// Module ID: 19627
// Function ID: 19628
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [10791, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19627 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 10791 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
