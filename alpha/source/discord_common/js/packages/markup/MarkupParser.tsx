// Module ID: 6936
// Function ID: 6937
// Name: markup/MarkupParser
// Dependencies: [6811, 2, 6812, 6937]

// Module 6936 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6811 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6812 */;
import MarkupParserTypes from "MarkupParserTypes" /* 6937 */;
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
