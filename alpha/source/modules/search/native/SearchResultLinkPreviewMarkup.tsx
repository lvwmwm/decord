// Module ID: 19976
// Function ID: 19977
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6893, 6894, 19977, 7016, 2]

// Module 19976 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6894 */;
import combineMarkupRules from "combineMarkupRules" /* 6893 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19977 */;
import MarkupParser from "markup/MarkupParser" /* 7016 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
