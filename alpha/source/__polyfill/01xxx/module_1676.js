// Module ID: 1676
// Function ID: 1677
// Dependencies: [1677, 1678, 1689, 1697, 1699, 1698]

// Module 1676
import _mod1677 from "module_1677" /* 1677 */;
import _mod1678 from "module_1678" /* 1678 */;
import processStyleValue from "processStyleValue" /* 1689 */;
import registerComponentPropsBuilder from "registerComponentPropsBuilder" /* 1697 */;
import propsBuilder from "propsBuilder" /* 1698 */;
import createPropsBuilderDefault from "createPropsBuilder" /* 1699 */;

for (const key10013 in _mod1677) {
  exports[key10013] = _mod1677[key10013];
  continue;
}
for (const key10017 in _mod1678) {
  exports[key10017] = _mod1678[key10017];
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
