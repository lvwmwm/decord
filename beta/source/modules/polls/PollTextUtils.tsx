// Module ID: 12297
// Function ID: 12298
// Name: PollTextUtils
// Dependencies: [7125, 7237, 2]
// Exports: getPollPlainText

// Module 12297 (PollTextUtils)
import MarkupUtilsDefault from "MarkupUtils" /* 7125 */;
import markup_MarkupParser from "markup/MarkupParser" /* 7237 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollTextUtils.tsx");

export function getPollPlainText(questionText) {
  const obj = MarkupUtilsDefault;
  const parsePollToASTResult = obj.parsePollToAST(questionText, true);
  const obj2 = markup_MarkupParser;
  obj2.walkAst(parsePollToASTResult, (type) => {
    if ("timestamp" === type.type) {
      type.content = type.formatted;
    }
  });
  const obj3 = markup_MarkupParser;
  return obj3.astToString(parsePollToASTResult);
}
