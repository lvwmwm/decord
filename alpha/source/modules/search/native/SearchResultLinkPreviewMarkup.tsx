// Module ID: 19626
// Function ID: 19627
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6697, 6698, 19627, 6820, 2]

// Module 19626 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6698 */;
import combineMarkupRules from "combineMarkupRules" /* 6697 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19627 */;
import MarkupParser from "markup/MarkupParser" /* 6820 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
