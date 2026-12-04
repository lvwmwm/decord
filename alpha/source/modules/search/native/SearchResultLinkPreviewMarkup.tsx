// Module ID: 19625
// Function ID: 19626
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6695, 6696, 19626, 6818, 2]

// Module 19625 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6696 */;
import combineMarkupRules from "combineMarkupRules" /* 6695 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19626 */;
import MarkupParser from "markup/MarkupParser" /* 6818 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
