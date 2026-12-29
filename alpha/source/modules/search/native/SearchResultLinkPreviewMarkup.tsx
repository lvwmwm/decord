// Module ID: 20022
// Function ID: 20023
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6894, 6895, 20023, 7017, 2]

// Module 20022 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6895 */;
import combineMarkupRules from "combineMarkupRules" /* 6894 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 20023 */;
import MarkupParser from "markup/MarkupParser" /* 7017 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
