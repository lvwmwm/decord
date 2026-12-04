// Module ID: 14868
// Function ID: 14869
// Name: ApplicationWidgetMarkupUtils
// Dependencies: [6695, 12, 6696, 14869, 5771, 6818, 2]
// Exports: parseApplicationWidgetText, parseApplicationWidgetTextToAST

// Module 14868 (ApplicationWidgetMarkupUtils)
import MarkupReactRulesDefault from "MarkupReactRules" /* 5771 */;
import MarkupRulesDefault from "MarkupRules" /* 6696 */;
import MarkupLiteralImageRuleDefault from "MarkupLiteralImageRule" /* 14869 */;
import combineMarkupRules from "combineMarkupRules" /* 6695 */;
import module_12 from "module_12" /* 12 */;
import MarkupParser_mod from "markup/MarkupParser" /* 6818 */;
import size from "module_2" /* 2 */;

const items = ["text", "link", "emoji"];
const items1 = [module_12.pick(MarkupRulesDefault.RULES, items), , ];
let obj = { image: MarkupLiteralImageRuleDefault };
items1[1] = obj;
items1[2] = MarkupReactRulesDefault();
const importDefaultResultResult = combineMarkupRules(items1);
let MarkupParser = MarkupParser_mod;
let closure_0 = MarkupParser.reactParserFor(importDefaultResultResult);
MarkupParser = MarkupParser_mod;
let closure_1 = MarkupParser.astParserFor(importDefaultResultResult);
const result = size.fileFinishedImporting("modules/application_widget/ApplicationWidgetMarkupUtils.native.tsx");

export const APPLICATION_WIDGET_TEXT_RULE_KEYS = items;
export function parseApplicationWidgetText(text, arg1) {
  const obj = { allowLinks: true };
  const merged = Object.assign(arg1);
  return closure_0(text, true, obj);
}
export function parseApplicationWidgetTextToAST(text, arg1) {
  const obj = { allowLinks: true };
  const merged = Object.assign(arg1);
  return closure_1(text, true, obj);
}
