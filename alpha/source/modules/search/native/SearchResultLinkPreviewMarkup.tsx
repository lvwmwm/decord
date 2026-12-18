// Module ID: 19887
// Function ID: 19888
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6823, 6824, 19888, 6946, 2]

// Module 19887 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6824 */;
import combineMarkupRules from "combineMarkupRules" /* 6823 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19888 */;
import MarkupParser from "markup/MarkupParser" /* 6946 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
