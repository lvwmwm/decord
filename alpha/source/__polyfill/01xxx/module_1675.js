// Module ID: 1675
// Function ID: 1676
// Dependencies: [1676, 1677, 1688, 1696, 1698, 1697]

// Module 1675
import _mod1676 from "module_1676" /* 1676 */;
import _mod1677 from "module_1677" /* 1677 */;
import processStyleValue from "processStyleValue" /* 1688 */;
import registerComponentPropsBuilder from "registerComponentPropsBuilder" /* 1696 */;
import propsBuilder from "propsBuilder" /* 1697 */;
import createPropsBuilderDefault from "createPropsBuilder" /* 1698 */;

for (const key10013 in _mod1676) {
  exports[key10013] = _mod1676[key10013];
  continue;
}
for (const key10017 in _mod1677) {
  exports[key10017] = _mod1677[key10017];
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
