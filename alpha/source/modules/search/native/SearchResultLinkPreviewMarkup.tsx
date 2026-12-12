// Module ID: 19623
// Function ID: 19624
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6728, 6729, 19624, 6851, 2]

// Module 19623 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6729 */;
import combineMarkupRules from "combineMarkupRules" /* 6728 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19624 */;
import MarkupParser from "markup/MarkupParser" /* 6851 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
