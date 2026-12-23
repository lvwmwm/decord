// Module ID: 15448
// Function ID: 15449
// Name: MarkupLiteralImageRule
// Dependencies: [2077, 5959, 2]

// Module 15448 (MarkupLiteralImageRule)
import _modDef2077 from "module_2077" /* 2077 */;
import MarkupTypes from "MarkupTypes" /* 5959 */;
import size from "module_2" /* 2 */;

let obj = {
  order: _modDef2077.defaultRules.link.order - 0.5,
  requiredFirstCharacters: ["!"],
  parse(content) {
    const obj = { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
    return obj;
  }
};
const merged = Object.assign(_modDef2077.defaultRules.image);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;
