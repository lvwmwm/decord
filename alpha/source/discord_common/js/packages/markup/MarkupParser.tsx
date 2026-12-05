// Module ID: 6820
// Function ID: 6821
// Name: markup/MarkupParser
// Dependencies: [6695, 2, 6696, 6821]

// Module 6820 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6695 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6696 */;
import MarkupParserTypes from "MarkupParserTypes" /* 6821 */;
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
