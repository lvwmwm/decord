// Module ID: 6796
// Function ID: 6797
// Name: markup/MarkupParser
// Dependencies: [6671, 2, 6672, 6797]

// Module 6796 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6671 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6672 */;
import MarkupParserTypes from "MarkupParserTypes" /* 6797 */;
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
