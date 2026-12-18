// Module ID: 19888
// Function ID: 19889
// Name: MarkupSearchResultLinkPreviewReactRules
// Dependencies: [11083, 2]
// Exports: createSearchResultLinkPreviewReactRules

// Module 19888 (MarkupSearchResultLinkPreviewReactRules)
import MarkupMessagePreviewReactRules from "MarkupMessagePreviewReactRules" /* 11083 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/markup/native/MarkupSearchResultLinkPreviewReactRules.tsx");

export function createSearchResultLinkPreviewReactRules() {
  const obj = MarkupMessagePreviewReactRules;
  return obj.createMessagePreviewReactRules({ customEmojiSize: 16 });
}
