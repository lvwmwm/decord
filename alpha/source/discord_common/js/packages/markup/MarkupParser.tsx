// Module ID: 7017
// Function ID: 7018
// Name: markup/MarkupParser
// Dependencies: [6892, 2, 6893, 7018]

// Module 7017 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6892 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6893 */;
import MarkupParserTypes from "MarkupParserTypes" /* 7018 */;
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
