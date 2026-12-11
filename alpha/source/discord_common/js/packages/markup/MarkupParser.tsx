// Module ID: 6850
// Function ID: 6851
// Name: markup/MarkupParser
// Dependencies: [6725, 2, 6726, 6851]

// Module 6850 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6725 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6726 */;
import MarkupParserTypes from "MarkupParserTypes" /* 6851 */;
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
