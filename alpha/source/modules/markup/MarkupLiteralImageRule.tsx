// Module ID: 15596
// Function ID: 15597
// Name: MarkupLiteralImageRule
// Dependencies: [2077, 5960, 2]

// Module 15596 (MarkupLiteralImageRule)
import _modDef2077 from "module_2077" /* 2077 */;
import MarkupTypes from "MarkupTypes" /* 5960 */;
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
