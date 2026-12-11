// Module ID: 6735
// Function ID: 6736
// Name: MarkupTextRule
// Dependencies: [2074, 2]
// Exports: textMarkupPatternWithExclusions

// Module 6735 (MarkupTextRule)
import _modDef2074 from "module_2074" /* 2074 */;
import size from "module_2" /* 2 */;

const module_2074_mod = _modDef2074;

let module_2074;
const tmp2 = /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|$)/;
const obj = { match: module_2074.anyScopeRegex(tmp2) };
const merged = Object.assign(_modDef2074.defaultRules.text);
module_2074 = module_2074_mod;
const result = size.fileFinishedImporting("modules/markup/MarkupTextRule.tsx");

export default obj;
export const textRegexp = tmp2;
export function textMarkupPatternWithExclusions(textExclusions) {
  const regExp = new RegExp("^[\\s\\S]+?(?=" + textExclusions + "|[^0-9A-Za-z\\s\\u00ff-\\uffff]|\\n\\n| {2,}\\n|\\w+:\\S|[0-9]+\\.|$)");
  return regExp;
}
