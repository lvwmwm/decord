// Module ID: 8667
// Function ID: 8668
// Name: PollTextUtils
// Dependencies: [6819, 6946, 2]
// Exports: getPollPlainText

// Module 8667 (PollTextUtils)
import MarkupUtilsDefault from "MarkupUtils" /* 6819 */;
import markup_MarkupParser from "markup/MarkupParser" /* 6946 */;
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
