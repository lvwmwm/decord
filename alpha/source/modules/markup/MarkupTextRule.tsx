// Module ID: 6806
// Function ID: 6807
// Name: MarkupTextRule
// Dependencies: [2075, 2]
// Exports: textMarkupPatternWithExclusions

// Module 6806 (MarkupTextRule)
import _modDef2075 from "module_2075" /* 2075 */;
import size from "module_2" /* 2 */;

const module_2075_mod = _modDef2075;

let module_2075;
const tmp2 = /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|$)/;
const obj = { match: module_2075.anyScopeRegex(tmp2) };
const merged = Object.assign(_modDef2075.defaultRules.text);
module_2075 = module_2075_mod;
const result = size.fileFinishedImporting("modules/markup/MarkupTextRule.tsx");

export default obj;
export const textRegexp = tmp2;
export function textMarkupPatternWithExclusions(textExclusions) {
  const regExp = new RegExp("^[\\s\\S]+?(?=" + textExclusions + "|[^0-9A-Za-z\\s\\u00ff-\\uffff]|\\n\\n| {2,}\\n|\\w+:\\S|[0-9]+\\.|$)");
  return regExp;
}
