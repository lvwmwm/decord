// Module ID: 19073
// Function ID: 19074
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [7129, 7130, 19074, 7237, 2]

// Module 19073 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 7130 */;
import combineMarkupRules from "combineMarkupRules" /* 7129 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19074 */;
import MarkupParser from "markup/MarkupParser" /* 7237 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
