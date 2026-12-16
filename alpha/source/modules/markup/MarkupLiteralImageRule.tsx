// Module ID: 15189
// Function ID: 15190
// Name: MarkupLiteralImageRule
// Dependencies: [2075, 5865, 2]

// Module 15189 (MarkupLiteralImageRule)
import _modDef2075 from "module_2075" /* 2075 */;
import MarkupTypes from "MarkupTypes" /* 5865 */;
import size from "module_2" /* 2 */;

let obj = {
  order: _modDef2075.defaultRules.link.order - 0.5,
  requiredFirstCharacters: ["!"],
  parse(content) {
    const obj = { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
    return obj;
  }
};
const merged = Object.assign(_modDef2075.defaultRules.image);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;
