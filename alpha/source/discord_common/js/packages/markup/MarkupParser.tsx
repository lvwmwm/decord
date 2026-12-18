// Module ID: 6946
// Function ID: 6947
// Name: markup/MarkupParser
// Dependencies: [6821, 2, 6822, 6947]

// Module 6946 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6821 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6822 */;
import MarkupParserTypes from "MarkupParserTypes" /* 6947 */;
import size from "module_2" /* 2 */;

const reactParserFor = MarkupParser.default.reactParserFor;
const astParserFor = MarkupParser.default.astParserFor;
const result = size.fileFinishedImporting("../discord_common/js/packages/markup/MarkupParser.tsx");
for (const key10026 in MarkupASTUtils) {
  exports[key10026] = MarkupASTUtils[key10026];
  continue;
}
for (const key10030 in MarkupParserTypes) {
  exports[key10030] = MarkupParserTypes[key10030];
  continue;
}

export { reactParserFor };
export { astParserFor };
