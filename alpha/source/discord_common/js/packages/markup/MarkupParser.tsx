// Module ID: 6845
// Function ID: 6846
// Name: markup/MarkupParser
// Dependencies: [6720, 2, 6721, 6846]

// Module 6845 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6720 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6721 */;
import MarkupParserTypes from "MarkupParserTypes" /* 6846 */;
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
