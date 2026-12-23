// Module ID: 19974
// Function ID: 19975
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6891, 6892, 19975, 7014, 2]

// Module 19974 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6892 */;
import combineMarkupRules from "combineMarkupRules" /* 6891 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19975 */;
import MarkupParser from "markup/MarkupParser" /* 7014 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
