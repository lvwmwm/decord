// Module ID: 6705
// Function ID: 6706
// Name: MarkupTextRule
// Dependencies: [2073, 2]
// Exports: textMarkupPatternWithExclusions

// Module 6705 (MarkupTextRule)
import _modDef2073 from "module_2073" /* 2073 */;
import size from "module_2" /* 2 */;

const module_2073_mod = _modDef2073;

let module_2073;
const tmp2 = /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|$)/;
const obj = { match: module_2073.anyScopeRegex(tmp2) };
const merged = Object.assign(_modDef2073.defaultRules.text);
module_2073 = module_2073_mod;
const result = size.fileFinishedImporting("modules/markup/MarkupTextRule.tsx");

export default obj;
export const textRegexp = tmp2;
export function textMarkupPatternWithExclusions(textExclusions) {
  const regExp = new RegExp("^[\\s\\S]+?(?=" + textExclusions + "|[^0-9A-Za-z\\s\\u00ff-\\uffff]|\\n\\n| {2,}\\n|\\w+:\\S|[0-9]+\\.|$)");
  return regExp;
}
