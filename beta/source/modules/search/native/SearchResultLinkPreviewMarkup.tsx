// Module ID: 19443
// Function ID: 19444
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6673, 6674, 19444, 6796, 2]

// Module 19443 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6674 */;
import combineMarkupRules from "combineMarkupRules" /* 6673 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19444 */;
import MarkupParser from "markup/MarkupParser" /* 6796 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
