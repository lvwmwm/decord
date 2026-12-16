// Module ID: 19445
// Function ID: 19446
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6673, 6674, 19446, 6796, 2]

// Module 19445 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6674 */;
import combineMarkupRules from "combineMarkupRules" /* 6673 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19446 */;
import MarkupParser from "markup/MarkupParser" /* 6796 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
