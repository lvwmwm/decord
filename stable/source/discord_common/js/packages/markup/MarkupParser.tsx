// Module ID: 7237
// Function ID: 7238
// Name: markup/MarkupParser
// Dependencies: [7127, 2, 7128, 7238]

// Module 7237 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 7127 */;
import MarkupASTUtils from "MarkupASTUtils" /* 7128 */;
import MarkupParserTypes from "MarkupParserTypes" /* 7238 */;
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
