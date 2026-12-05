// Module ID: 8497
// Function ID: 8498
// Name: PollTextUtils
// Dependencies: [6666, 6793, 2]
// Exports: getPollPlainText

// Module 8497 (PollTextUtils)
import MarkupUtilsDefault from "MarkupUtils" /* 6666 */;
import markup_MarkupParser from "markup/MarkupParser" /* 6793 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollTextUtils.tsx");

export function getPollPlainText(questionText) {
  const obj = MarkupUtilsDefault;
  const parsePollToASTResult = obj.parsePollToAST(questionText, true);
  const obj2 = markup_MarkupParser;
  obj2.walkAst(parsePollToASTResult, (type) => {
    if ("timestamp" === type.type) {
      type.content = type.formatted;
    } else {
      const tmp = "emoji" === type.type && typeof type.surrogate === "string";
      if (tmp) {
        type.content = type.surrogate;
      }
    }
  });
  const obj3 = markup_MarkupParser;
  return obj3.astToString(parsePollToASTResult);
}
