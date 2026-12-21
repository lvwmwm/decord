// Module ID: 15330
// Function ID: 15331
// Name: MarkupLiteralImageRule
// Dependencies: [2076, 5861, 2]

// Module 15330 (MarkupLiteralImageRule)
import _modDef2076 from "module_2076" /* 2076 */;
import MarkupTypes from "MarkupTypes" /* 5861 */;
import size from "module_2" /* 2 */;

let obj = {
  order: _modDef2076.defaultRules.link.order - 0.5,
  requiredFirstCharacters: ["!"],
  parse(content) {
    const obj = { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
    return obj;
  }
};
const merged = Object.assign(_modDef2076.defaultRules.image);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;
