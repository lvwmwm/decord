// Module ID: 6754
// Function ID: 6755
// Name: markup/MarkupParser
// Dependencies: [6629, 2, 6630, 6755]

// Module 6754 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6629 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6630 */;
import MarkupParserTypes from "MarkupParserTypes" /* 6755 */;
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
