// Module ID: 14799
// Function ID: 14800
// Name: MarkupLiteralImageRule
// Dependencies: [2072, 5706, 2]

// Module 14799 (MarkupLiteralImageRule)
import _modDef2072 from "module_2072" /* 2072 */;
import MarkupTypes from "MarkupTypes" /* 5706 */;
import size from "module_2" /* 2 */;

let obj = {
  order: _modDef2072.defaultRules.link.order - 0.5,
  requiredFirstCharacters: ["!"],
  parse(content) {
    const obj = { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
    return obj;
  }
};
const merged = Object.assign(_modDef2072.defaultRules.image);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;
