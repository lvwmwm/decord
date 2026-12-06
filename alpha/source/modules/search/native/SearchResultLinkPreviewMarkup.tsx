// Module ID: 19395
// Function ID: 19396
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6670, 6671, 19396, 6793, 2]

// Module 19395 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6671 */;
import combineMarkupRules from "combineMarkupRules" /* 6670 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19396 */;
import MarkupParser from "markup/MarkupParser" /* 6793 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
