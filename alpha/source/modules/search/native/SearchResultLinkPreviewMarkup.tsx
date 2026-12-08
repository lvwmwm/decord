// Module ID: 19453
// Function ID: 19454
// Name: SearchResultLinkPreviewMarkup
// Dependencies: [6674, 6675, 19454, 6797, 2]

// Module 19453 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6675 */;
import combineMarkupRules from "combineMarkupRules" /* 6674 */;
import MarkupSearchResultLinkPreviewReactRules from "MarkupSearchResultLinkPreviewReactRules" /* 19454 */;
import MarkupParser from "markup/MarkupParser" /* 6797 */;
import size from "module_2" /* 2 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, ];
items[1] = MarkupSearchResultLinkPreviewReactRules.createSearchResultLinkPreviewReactRules();
const importDefaultResultResult = combineMarkupRules(items);
const reactParserForResult = MarkupParser.reactParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = reactParserForResult;
