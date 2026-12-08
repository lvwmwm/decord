// Module ID: 14992
// Function ID: 14993
// Name: MarkupLiteralImageRule
// Dependencies: [2073, 5745, 2]

// Module 14992 (MarkupLiteralImageRule)
import _modDef2073 from "module_2073" /* 2073 */;
import MarkupTypes from "MarkupTypes" /* 5745 */;
import size from "module_2" /* 2 */;

let obj = {
  order: _modDef2073.defaultRules.link.order - 0.5,
  requiredFirstCharacters: ["!"],
  parse(content) {
    const obj = { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
    return obj;
  }
};
const merged = Object.assign(_modDef2073.defaultRules.image);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;
