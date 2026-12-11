// Module ID: 19583
// Function ID: 19584
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6727, 6728, 19584, 6850, 2]

// Module 19583 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6728 */;
import combineMarkupRules from "combineMarkupRules" /* 6727 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19584 */;
import MarkupParser from "markup/MarkupParser" /* 6850 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
