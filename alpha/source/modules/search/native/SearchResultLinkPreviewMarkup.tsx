// Module ID: 19852
// Function ID: 19853
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6795, 6796, 19853, 6918, 2]

// Module 19852 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6796 */;
import combineMarkupRules from "combineMarkupRules" /* 6795 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19853 */;
import MarkupParser from "markup/MarkupParser" /* 6918 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
