// Module ID: 19556
// Function ID: 19557
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6631, 6632, 19557, 6754, 2]

// Module 19556 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6632 */;
import combineMarkupRules from "combineMarkupRules" /* 6631 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19557 */;
import MarkupParser from "markup/MarkupParser" /* 6754 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
