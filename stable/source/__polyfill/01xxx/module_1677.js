// Module ID: 1677
// Function ID: 1678
// Dependencies: [1678, 1679, 1690, 1698, 1700, 1699]

// Module 1677
import _mod1678 from "module_1678" /* 1678 */;
import _mod1679 from "module_1679" /* 1679 */;
import processStyleValue from "processStyleValue" /* 1690 */;
import registerComponentPropsBuilder from "registerComponentPropsBuilder" /* 1698 */;
import propsBuilder from "propsBuilder" /* 1699 */;
import createPropsBuilderDefault from "createPropsBuilder" /* 1700 */;

for (const key10013 in _mod1678) {
  exports[key10013] = _mod1678[key10013];
  continue;
}
for (const key10017 in _mod1679) {
  exports[key10017] = _mod1679[key10017];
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
