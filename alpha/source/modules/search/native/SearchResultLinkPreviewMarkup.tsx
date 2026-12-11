// Module ID: 19552
// Function ID: 19553
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6722, 6723, 19553, 6845, 2]

// Module 19552 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6723 */;
import combineMarkupRules from "combineMarkupRules" /* 6722 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19553 */;
import MarkupParser from "markup/MarkupParser" /* 6845 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
