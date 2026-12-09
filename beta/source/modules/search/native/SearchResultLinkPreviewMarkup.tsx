// Module ID: 19434
// Function ID: 19435
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6671, 6672, 19435, 6794, 2]

// Module 19434 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6672 */;
import combineMarkupRules from "combineMarkupRules" /* 6671 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19435 */;
import MarkupParser from "markup/MarkupParser" /* 6794 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
