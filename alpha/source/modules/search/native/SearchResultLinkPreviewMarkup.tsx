// Module ID: 19766
// Function ID: 19767
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6798, 6799, 19767, 6921, 2]

// Module 19766 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6799 */;
import combineMarkupRules from "combineMarkupRules" /* 6798 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19767 */;
import MarkupParser from "markup/MarkupParser" /* 6921 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
