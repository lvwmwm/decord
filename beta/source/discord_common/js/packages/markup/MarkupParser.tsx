// Module ID: 7014
// Function ID: 7015
// Name: markup/MarkupParser
// Dependencies: [6889, 2, 6890, 7015]

// Module 7014 (markup/MarkupParser)
import MarkupParser from "MarkupParser" /* 6889 */;
import MarkupASTUtils from "MarkupASTUtils" /* 6890 */;
import MarkupParserTypes from "MarkupParserTypes" /* 7015 */;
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
