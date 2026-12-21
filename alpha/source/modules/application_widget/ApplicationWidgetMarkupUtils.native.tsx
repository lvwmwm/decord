// Module ID: 15329
// Function ID: 15330
// Name: ApplicationWidgetMarkupUtils
// Dependencies: [6795, 12, 6796, 15330, 5862, 6918, 2]
// Exports: parseApplicationWidgetText, parseApplicationWidgetTextToAST

// Module 15329 (ApplicationWidgetMarkupUtils)
import MarkupReactRulesDefault from "MarkupReactRules" /* 5862 */;
import MarkupRulesDefault from "MarkupRules" /* 6796 */;
import MarkupLiteralImageRuleDefault from "MarkupLiteralImageRule" /* 15330 */;
import combineMarkupRules from "combineMarkupRules" /* 6795 */;
import module_12 from "module_12" /* 12 */;
import MarkupParser_mod from "markup/MarkupParser" /* 6918 */;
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
export function parseApplicationWidgetText(formatResult, arg1) {
  const obj = { allowLinks: true };
  const merged = Object.assign(arg1);
  return closure_0(formatResult, true, obj);
}
export function parseApplicationWidgetTextToAST(formatResult, arg1) {
  const obj = { allowLinks: true };
  const merged = Object.assign(arg1);
  return closure_1(formatResult, true, obj);
}
