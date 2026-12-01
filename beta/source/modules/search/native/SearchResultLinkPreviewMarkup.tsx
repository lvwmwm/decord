// Module ID: 19016
// Function ID: 19017
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [7072, 7073, 19017, 7180, 2]

// Module 19016 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 7073 */;
import combineMarkupRules from "combineMarkupRules" /* 7072 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19017 */;
import MarkupParser from "markup/MarkupParser" /* 7180 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
