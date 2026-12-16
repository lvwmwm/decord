// Module ID: 1678
// Function ID: 1679
// Dependencies: [1679, 1680, 1691, 1699, 1701, 1700]

// Module 1678
import _mod1679 from "module_1679" /* 1679 */;
import _mod1680 from "module_1680" /* 1680 */;
import processStyleValue from "processStyleValue" /* 1691 */;
import registerComponentPropsBuilder from "registerComponentPropsBuilder" /* 1699 */;
import propsBuilder from "propsBuilder" /* 1700 */;
import createPropsBuilderDefault from "createPropsBuilder" /* 1701 */;

for (const key10013 in _mod1679) {
  exports[key10013] = _mod1679[key10013];
  continue;
}
for (const key10017 in _mod1680) {
  exports[key10017] = _mod1680[key10017];
  continue;
}
for (const key10021 in processStyleValue) {
  exports[key10021] = processStyleValue[key10021];
  continue;
}
for (const key10025 in registerComponentPropsBuilder) {
  exports[key10025] = registerComponentPropsBuilder[key10025];
  continue;
}

export const createPropsBuilder = createPropsBuilderDefault;
export const stylePropsBuilder = propsBuilder.stylePropsBuilder;
