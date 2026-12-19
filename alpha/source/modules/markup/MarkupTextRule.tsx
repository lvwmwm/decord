// Module ID: 6803
// Function ID: 6804
// Name: MarkupTextRule
// Dependencies: [2076, 2]
// Exports: textMarkupPatternWithExclusions

// Module 6803 (MarkupTextRule)
import _modDef2076 from "module_2076" /* 2076 */;
import size from "module_2" /* 2 */;

const module_2076_mod = _modDef2076;

let module_2076;
const tmp2 = /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|$)/;
const obj = { match: module_2076.anyScopeRegex(tmp2) };
const merged = Object.assign(_modDef2076.defaultRules.text);
module_2076 = module_2076_mod;
const result = size.fileFinishedImporting("modules/markup/MarkupTextRule.tsx");

export default obj;
export const textRegexp = tmp2;
export function textMarkupPatternWithExclusions(textExclusions) {
  const regExp = new RegExp("^[\\s\\S]+?(?=" + textExclusions + "|[^0-9A-Za-z\\s\\u00ff-\\uffff]|\\n\\n| {2,}\\n|\\w+:\\S|[0-9]+\\.|$)");
  return regExp;
}
